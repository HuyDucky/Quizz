# Build lại pixelfx-bundle.js
1. Đặt thư mục `quiz/` (stage.js, entry.js) cạnh `src/` của repo pixelfx v0.3.1 (patch-gg/pixelfx).
2. `npm install` rồi:
   npx esbuild quiz/entry.js --bundle --minify --format=iife --target=es2019 --outfile=pixelfx-bundle.js
3. Chép pixelfx-bundle.js cạnh index.html (đã có sẵn `<script src="pixelfx-bundle.js" defer>` trước app.js).
