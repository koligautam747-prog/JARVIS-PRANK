JARVIS PRANK — Windows 10 setup

यह केवल नकली स्क्रीन एनीमेशन है। इससे दोस्त के फोन का वास्तविक कंट्रोल, कैमरा,
माइक, फाइल, ऐप या अकाउंट एक्सेस नहीं होता। दोस्त की जानकारी/सहमति से ही चलाएँ।

1) Node.js LTS इंस्टॉल करें: https://nodejs.org/
2) इस फोल्डर में PowerShell खोलें।
3) चलाएँ: npm install
4) PIN बदलकर सर्वर शुरू करें:
   $env:PRANK_PIN="अपना-मजबूत-PIN"
   npm start
5) अपने कंप्यूटर पर खोलें:
   http://localhost:3000/controller.html
   PIN डालकर कंट्रोलर कनेक्ट करें।
6) उसी कंप्यूटर पर प्रतिभागी पेज टेस्ट करें:
   http://localhost:3000/

Android फोन से खोलने के लिए सर्वर को किसी HTTPS hosting पर deploy करना होगा
(या सुरक्षित tunnel इस्तेमाल करना होगा)। केवल localhost लिंक फोन पर काम नहीं करेगा।
किसी सार्वजनिक इंटरनेट पर PIN बदले बिना सर्वर न चलाएँ।
डेमो शुरू करने के लिए Android ब्राउज़र में पेज खोलकर “Start the prank screen”
दबाएँ, फिर कंट्रोलर से START/STOP/ALERT/REVEAL चलाएँ।
