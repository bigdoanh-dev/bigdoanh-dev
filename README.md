# Nguyễn Viết Doanh — Portfolio

Portfolio cá nhân giới thiệu kinh nghiệm AI / Backend tại AIRC, dự án, nghiên cứu khoa học và kỹ năng chuyên môn.

## Chạy trên máy

Yêu cầu Node.js 22 và npm.

~~~sh
npm ci
npm run dev
~~~

Tạo và xem bản build

~~~sh
npm run build
npm run preview
~~~

## Nội dung

Chỉnh sửa `src/app/content.ts` để cập nhật liên kết, dự án, bài báo và kỹ năng. Giao diện nằm trong `src/app/App.tsx` và `src/styles/portfolio.css`.

## GitHub Pages

Workflow `.github/workflows/deploy.yml` build và triển khai khi có thay đổi trên `main`. Trong Settings → Pages → Build and deployment, chọn **GitHub Actions** làm Source. Có thể chạy lại từ Actions → Deploy portfolio to GitHub Pages.

Địa chỉ dự kiến: https://bigdoanh-dev.github.io/Profile-ca-nhan/

