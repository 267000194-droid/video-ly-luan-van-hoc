# Mở đầu thuyết trình — Lý luận văn học

Video Remotion paper cutout / pop-up diorama, 1920×1080, 30 fps, chính xác 1.350 frame (45 giây). Năm cảnh dài lần lượt 11, 9, 9, 6 và 10 giây. Không có thanh phụ đề; lời nhân vật nằm trong bong bóng giấy có hiệu ứng gõ chữ.

## Chuẩn bị âm thanh

Tạo nhạc nền gốc và SFX offline bằng Node.js:

```cmd
node scripts\generate-audio.cjs
```

Tạo 10 đoạn giọng Việt bằng Edge TTS (cần internet):

```cmd
py -m pip install edge-tts
py scripts\generate-voice.py
```

Script ghi file MP3 vào `public\audio\voice\`. Narrator dùng giọng nam trầm ấm; sinh viên dùng giọng nữ trẻ; giảng viên dùng giọng nam với cao độ thấp và nhịp nghiêm nghị. Script dùng hai voice ID Edge TTS tiếng Việt phổ biến và tách profile giảng viên bằng pitch/rate; nếu `edge-tts --list-voices` trên máy bạn có thêm voice tiếng Việt, đổi ID giảng viên trong `scripts\generate-voice.py` để dùng voice riêng. Danh sách Microsoft Speech hiện liệt kê hai voice Standard Neural tiếng Việt là HoaiMy và NamMinh. ([Microsoft Speech voice list](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support))

Hai MP3 được nêu trong yêu cầu không có trong workspace và mình không tải chúng từ nguồn ngoài. Composition dùng hai cue WAV gốc `music-part-1.wav` và `music-part-2.wav`, chạy lần lượt 0–20 và 20–45 giây với mức âm lượng/fade đã đặt. Nếu bạn có bản MP3 được phép sử dụng, thay nguồn trong component `Music` ở `src/Video.tsx`.

## Chạy Studio

```cmd
npm run studio
```

Mở composition `LiteratureIntro`. Xuất video bằng `npm run render`.
