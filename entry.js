// Điểm vào để esbuild đóng gói thành pixelfx-bundle.js (IIFE) — không bao giờ trùng tên biến vì esbuild tự đổi tên.
import { createStage, renderPreview, MODULE_COUNT } from "./stage.js";

window.PixelFxBundle = { ready: true, version: "0.3.1", count: MODULE_COUNT, createStage, renderPreview };
window.dispatchEvent(new CustomEvent("pixelfx-ready", { detail: { count: MODULE_COUNT } }));
