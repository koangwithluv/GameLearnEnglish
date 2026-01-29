# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    ## Everyday English Trainer (React + Vite + TypeScript)

    Mini app luyện từ vựng đời sống với 2 chế độ: Quiz trắc nghiệm (15s/câu, xáo trộn, có bỏ qua) và Flashcards (đánh dấu đã nhớ). UI song ngữ VI/EN, nhớ lựa chọn ngôn ngữ và điểm kỷ lục trong localStorage.

    ### Tính năng
    - 25 mục từ vựng đời sống, câu hỏi xáo trộn mỗi lượt.
    - Timer cố định 15s, hiển thị tiến độ và đồng hồ đếm ngược.
    - Bỏ qua câu không trừ điểm; tính điểm, streak, lưu high score.
    - Flashcards: lật thẻ, đánh dấu đã nhớ, lưu tiến trình.
    - UI song ngữ, nhớ lựa chọn ngôn ngữ.
    - Animation nhẹ, không âm thanh.

    ### Cài đặt & chạy
    ```bash
    npm install
    npm run dev
    ```
    Mở URL dev Vite in ra (mặc định http://localhost:5173).

    ### Build sản phẩm
    ```bash
    npm run build
    npm run preview
    ```

    ### Cấu trúc chính
    - [src/App.tsx](src/App.tsx): shell, chọn chế độ, toggle ngôn ngữ.
    - [src/data/words.ts](src/data/words.ts): dữ liệu từ vựng.
    - [src/i18n.ts](src/i18n.ts): từ điển UI và lưu ngôn ngữ.
    - [src/hooks/useQuiz.ts](src/hooks/useQuiz.ts): logic quiz, timer, điểm, xáo trộn, skip.
    - [src/hooks/useFlashcards.ts](src/hooks/useFlashcards.ts): logic flashcards và trạng thái đã nhớ.
    - [src/components/QuizView.tsx](src/components/QuizView.tsx): giao diện quiz.
    - [src/components/FlashcardView.tsx](src/components/FlashcardView.tsx): giao diện flashcards.
    - [src/App.css](src/App.css), [src/index.css](src/index.css): giao diện và hiệu ứng.
    files: ['**/*.{ts,tsx}'],
