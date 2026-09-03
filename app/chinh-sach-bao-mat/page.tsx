import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chính sách bảo mật · Thiên Các",
  description: "Chính sách bảo mật và xử lý dữ liệu cá nhân của Thiên Các.",
};

const UPDATED_AT = "07/08/2026";
const CONTACT_EMAIL = "bqhieu2604@gmail.com";

export default function PrivacyPolicyPage() {
  return (
    <div className="tvc-app">
      <div className="tvc-legal-header">
        <div className="tvc-container-narrow">
          <Link href="/" className="tvc-legal-back">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
            </svg>
            Về trang chủ
          </Link>
          <h1>Chính sách bảo mật</h1>
          <div className="updated">Cập nhật lần cuối: {UPDATED_AT}</div>
        </div>
      </div>

      <div className="tvc-legal-body">
        <div className="tvc-container-narrow">
          <h2>1. Giới thiệu</h2>
          <p>
            Chính sách này giải thích cách Thiên Các (&quot;chúng tôi&quot;) thu thập, sử dụng, lưu
            trữ và bảo vệ thông tin của người dùng, bao gồm cả thông tin có được thông qua tích hợp
            với TikTok (Login Kit, Share Kit và Content Posting API).
          </p>

          <h2>2. Thông tin chúng tôi thu thập</h2>
          <ul>
            <li>
              <strong>Thông tin tài khoản:</strong> tên hiển thị, và (nếu đăng nhập qua TikTok) mã định
              danh người dùng TikTok (open id/union id), tên hiển thị và ảnh đại diện công khai trên
              TikTok.
            </li>
            <li>
              <strong>Dữ liệu sử dụng:</strong> lịch sử đọc, truyện đã đánh dấu/theo dõi, lượt xem
              chương truyện, nhằm cải thiện trải nghiệm đọc.
            </li>
            <li>
              <strong>Dữ liệu chia sẻ lên TikTok:</strong> khi bạn chủ động dùng tính năng chia sẻ, nội
              dung bạn chọn (ví dụ tiêu đề truyện, đoạn trích, hình ảnh bìa) sẽ được gửi tới TikTok
              theo đúng lựa chọn và xác nhận của bạn tại thời điểm chia sẻ.
            </li>
            <li>
              <strong>Dữ liệu kỹ thuật:</strong> địa chỉ IP, loại thiết bị, trình duyệt, và cookie phục
              vụ việc vận hành trang.
            </li>
          </ul>

          <h2>3. Cách chúng tôi sử dụng thông tin</h2>
          <ul>
            <li>Xác thực và duy trì đăng nhập tài khoản, kể cả đăng nhập qua TikTok.</li>
            <li>Cá nhân hóa trải nghiệm đọc (gợi ý truyện, lịch sử đọc, đánh dấu).</li>
            <li>Thực hiện yêu cầu chia sẻ nội dung lên TikTok theo đúng thao tác của bạn.</li>
            <li>Bảo trì, giám sát và cải thiện chất lượng dịch vụ, phòng chống gian lận/lạm dụng.</li>
          </ul>
          <p>
            Chúng tôi <strong>không</strong> sử dụng dữ liệu lấy từ nền tảng TikTok cho mục đích quảng
            cáo, không bán hoặc cho thuê dữ liệu cá nhân cho bên thứ ba.
          </p>

          <h2>4. Chia sẻ thông tin với bên thứ ba</h2>
          <p>
            Chúng tôi không bán dữ liệu cá nhân. Thông tin chỉ được chia sẻ trong các trường hợp:
          </p>
          <ul>
            <li>
              Với TikTok, giới hạn trong phạm vi cần thiết để thực hiện đăng nhập (Login Kit) hoặc chia
              sẻ nội dung (Share Kit/Content Posting API) mà bạn chủ động yêu cầu.
            </li>
            <li>Với nhà cung cấp hạ tầng kỹ thuật (lưu trữ, cơ sở dữ liệu) phục vụ vận hành dịch vụ.</li>
            <li>Khi có yêu cầu hợp pháp từ cơ quan nhà nước có thẩm quyền.</li>
          </ul>

          <h2>5. Tuân thủ chính sách nền tảng TikTok</h2>
          <p>
            Việc thu thập và sử dụng dữ liệu TikTok của người dùng tuân thủ{" "}
            <a href="https://www.tiktok.com/legal/page/row/developer-terms/vi" target="_blank" rel="noopener noreferrer">
              Điều khoản dành cho nhà phát triển của TikTok
            </a>{" "}
            và các chính sách liên quan. Dữ liệu lấy từ TikTok chỉ được dùng cho đúng mục đích đã khai
            báo (đăng nhập/chia sẻ nội dung), không lưu trữ lâu hơn mức cần thiết và không chuyển giao
            cho bên thứ ba ngoài phạm vi đã nêu.
          </p>

          <h2>6. Lưu trữ và bảo mật dữ liệu</h2>
          <p>
            Dữ liệu được lưu trữ trên hạ tầng có kiểm soát truy cập. Chúng tôi áp dụng các biện pháp
            kỹ thuật hợp lý để bảo vệ thông tin khỏi truy cập, thay đổi hoặc tiết lộ trái phép. Dữ
            liệu chỉ được lưu trong thời gian cần thiết cho mục đích đã nêu hoặc theo yêu cầu pháp luật.
          </p>

          <h2>7. Quyền của bạn</h2>
          <ul>
            <li>Yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân đã cung cấp.</li>
            <li>Hủy liên kết tài khoản TikTok khỏi Thiên Các bất kỳ lúc nào; sau khi hủy, chúng tôi ngừng sử dụng dữ liệu lấy từ TikTok cho tài khoản đó.</li>
            <li>Rút lại sự đồng ý đối với việc xử lý dữ liệu, dẫn đến việc một số tính năng có thể không khả dụng.</li>
          </ul>
          <p>
            Để thực hiện các quyền trên, vui lòng liên hệ theo email ở mục 10.
          </p>

          <h2>8. Cookie</h2>
          <p>
            Thiên Các sử dụng cookie ở mức tối thiểu cần thiết để duy trì phiên đăng nhập và ghi nhớ
            tùy chọn hiển thị. Bạn có thể tắt cookie trong trình duyệt, tuy nhiên một số tính năng có
            thể không hoạt động đầy đủ.
          </p>

          <h2>9. Trẻ em</h2>
          <p>
            Dịch vụ không hướng đến người dùng dưới 13 tuổi. Chúng tôi không cố ý thu thập dữ liệu cá
            nhân từ trẻ em dưới độ tuổi này.
          </p>

          <h2>10. Thay đổi chính sách</h2>
          <p>
            Chính sách này có thể được cập nhật theo thời gian. Phiên bản mới nhất luôn được đăng tại
            trang này kèm ngày cập nhật.
          </p>

          <h2>11. Liên hệ</h2>
          <p>
            Mọi câu hỏi về Chính sách bảo mật hoặc yêu cầu liên quan đến dữ liệu cá nhân, vui lòng liên
            hệ: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>

      <footer className="tvc-footer">
        <div>Thiên Các · Nơi vạn quyển hội tụ</div>
      </footer>
    </div>
  );
}
