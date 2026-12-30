import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'audio', 'voice');
const lines = [
  ['narration-scene1', 'Nhiều người ngỡ văn chương chỉ là cuộc dạo chơi cảm xúc, viết tùy tiện và thoát ly thực tại...'],
  ['student-scene1', 'Em viết theo cảm hứng thôi ạ, cứ tưởng tượng ra tình huống thật kịch tính, vô lý một chút cũng chẳng sao!'],
  ['teacher-scene1', 'Xa rời thực tại và phi lý thế này thì bài văn rỗng tuếch rồi!'],
  ['narration-scene2', 'Nhưng khi đối diện với nhịp thở sôi động của cuộc đời ngoài kia...'],
  ['student-scene2', 'Khoan đã... mọi câu chuyện đều bắt nguồn từ chính cuộc sống này mà!'],
  ['teacher-scene3', 'Đúng vậy! Văn học phản ánh tồn tại xã hội bằng tư duy logic!'],
  ['student-scene3', 'Em hiểu rồi! Phải có khung Lý luận văn học làm nền tảng!'],
  ['narration-scene3', 'Bởi văn chương đích thực luôn được chưng cất từ đời sống trên nền tảng tư duy logic.'],
  ['narration-scene4', 'Và đó chính là chìa khóa cho bài thuyết trình hôm nay: Môn Lý luận văn học — Chương 3: Ý thức xã hội trong văn học.'],
  ['narration-scene5', 'Đồng hành cùng các bạn là 5 mảnh ghép của nhóm chúng mình: Nguyễn Minh Châu, Nguyễn Ngọc Diệu, Nguyễn Mai Linh, Vũ Thùy Trang và Ngô Hoàng Bảo Trâm!'],
];

await mkdir(outDir, {recursive: true});
for (let index = 0; index < lines.length; index++) {
  const [name, text] = lines[index];
  const url = new URL('https://translate.google.com/translate_tts');
  url.search = new URLSearchParams({ie: 'UTF-8', client: 'tw-ob', tl: 'vi', q: text}).toString();
  const response = await fetch(url, {headers: {'User-Agent': 'Mozilla/5.0'}});
  if (!response.ok) throw new Error(`Google Translate TTS returned ${response.status} for ${name}`);
  const audio = Buffer.from(await response.arrayBuffer());
  if (!audio.length) throw new Error(`Google Translate TTS returned empty audio for ${name}`);
  await writeFile(path.join(outDir, `${name}.mp3`), audio);
  console.log(`Created ${name}.mp3 (${audio.length} bytes)`);
  if (index < lines.length - 1) await new Promise((resolve) => setTimeout(resolve, 500));
}
