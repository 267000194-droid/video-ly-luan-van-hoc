"""Generate the ten Vietnamese lines used by LiteratureIntro with Edge TTS.

Run from the project root: py -m pip install edge-tts && py scripts/generate-voice.py
Requires an internet connection to Microsoft's Edge speech service.
"""
import asyncio
from pathlib import Path
import edge_tts

OUT = Path(__file__).resolve().parent.parent / "public" / "audio" / "voice"
OUT.mkdir(parents=True, exist_ok=True)

# Separate voice, rate, and pitch settings create three distinct delivery
# profiles. Replace the teacher voice ID here if another Vietnamese voice is
# available in the Edge TTS voice list on your machine.
LINES = [
    ("narration-scene1", "Vi-VN-NamMinhNeural", "+15%", "+2Hz", "Nhiều người ngỡ văn chương chỉ là cuộc dạo chơi cảm xúc, viết tùy tiện và thoát ly thực tại..."),
    ("student-scene1", "Vi-VN-HoaiMyNeural", "+15%", "+4Hz", "Em viết theo cảm hứng thôi ạ, cứ tưởng tượng ra tình huống thật kịch tính, vô lý một chút cũng chẳng sao!"),
    ("teacher-scene1", "Vi-VN-NamMinhNeural", "+15%", "-8Hz", "Xa rời thực tại và phi lý thế này thì bài văn rỗng tuếch rồi!"),
    ("narration-scene2", "Vi-VN-NamMinhNeural", "+15%", "+2Hz", "Nhưng khi đối diện với nhịp thở sôi động của cuộc đời ngoài kia..."),
    ("student-scene2", "Vi-VN-HoaiMyNeural", "+15%", "+4Hz", "Khoan đã... mọi câu chuyện đều bắt nguồn từ chính cuộc sống này mà!"),
    ("teacher-scene3", "Vi-VN-NamMinhNeural", "+15%", "-8Hz", "Đúng vậy! Văn học phản ánh tồn tại xã hội bằng tư duy logic!"),
    ("student-scene3", "Vi-VN-HoaiMyNeural", "+15%", "+4Hz", "Em hiểu rồi! Phải có khung Lý luận văn học làm nền tảng!"),
    ("narration-scene3", "Vi-VN-NamMinhNeural", "+15%", "+2Hz", "Bởi văn chương đích thực luôn được chưng cất từ đời sống trên nền tảng tư duy logic."),
    ("narration-scene4", "Vi-VN-NamMinhNeural", "+15%", "+2Hz", "Và đó chính là chìa khóa cho bài thuyết trình hôm nay: Môn Lý luận văn học — Chương 3: Ý thức xã hội trong văn học."),
    ("narration-scene5", "Vi-VN-NamMinhNeural", "+15%", "+2Hz", "Đồng hành cùng các bạn là 5 mảnh ghép của nhóm chúng mình: Nguyễn Minh Châu, Nguyễn Ngọc Diệu, Nguyễn Mai Linh, Vũ Thuỳ Trang và Ngô Hoàng Bảo Trâm!"),
]

async def main():
    for name, voice, rate, pitch, text in LINES:
        path = OUT / f"{name}.mp3"
        await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(path))
        print(f"Created {path.name}")

asyncio.run(main())
