import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng · Thiên Các",
  description: "Điều khoản sử dụng dịch vụ Thiên Các.",
};

const UPDATED_AT = "07/08/2026";
const CONTACT_EMAIL = "bqhieu2604@gmail.com";

export default function TermsOfServicePage() {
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
          <h1>Điều khoản sử dụng</h1>
          <div className="updated">Cập nhật lần cuối: {UPDATED_AT}</div>
        </div>
      </div>

      <div className="tvc-legal-body">
        <div className="tvc-container-narrow">
          <h2>1. Chấp thuận điều khoản</h2>
          <p>
            Thiên Các (&quot;chúng tôi&quot;, &quot;Trang&quot;) là nền tảng đọc truyện chữ trực tuyến
            (tiên hiệp, kiếm hiệp, huyền ảo…). Khi truy cập hoặc sử dụng Thiên Các, bạn (&quot;người
            dùng&quot;) đồng ý tuân thủ các Điều khoản sử dụng này. Nếu không đồng ý, vui lòng ngừng
            sử dụng dịch vụ.
          </p>

          <h2>2. Mô tả dịch vụ</h2>
          <p>
            Thiên Các cung cấp cho người dùng khả năng đọc, tìm kiếm, đánh dấu và theo dõi các tác
            phẩm truyện chữ. Một số tính năng có thể yêu cầu đăng nhập bằng tài khoản, bao gồm đăng
            nhập thông qua tài khoản TikTok.
          </p>

          <h2>3. Tài khoản người dùng</h2>
          <p>
            Bạn có thể tạo tài khoản trực tiếp hoặc đăng nhập bằng tài khoản TikTok của mình (TikTok
            Login Kit). Bạn chịu trách nhiệm bảo mật thông tin đăng nhập và mọi hoạt động diễn ra
            dưới tài khoản của mình.
          </p>

          <h2>4. Kết nối với TikTok</h2>
          <ul>
            <li>
              <strong>Đăng nhập bằng TikTok:</strong> khi bạn chọn đăng nhập qua TikTok, chúng tôi chỉ
              lấy các thông tin cơ bản do TikTok cung cấp (ví dụ: tên hiển thị, ảnh đại diện, mã định
              danh người dùng) để tạo và xác thực tài khoản trên Thiên Các.
            </li>
            <li>
              <strong>Chia sẻ nội dung lên TikTok:</strong> Thiên Các có thể cho phép bạn chủ động chia
              sẻ một truyện, chương truyện hoặc đoạn trích lên TikTok thông qua Share Kit / Content
              Posting API. Hành động đăng tải chỉ diễn ra khi có sự xác nhận rõ ràng của bạn; chúng tôi
              không tự ý đăng nội dung thay bạn lên TikTok.
            </li>
            <li>
              Việc bạn sử dụng tài khoản TikTok với Thiên Các cũng chịu sự điều chỉnh của{" "}
              <a href="https://www.tiktok.com/legal/page/row/terms-of-service/vi" target="_blank" rel="noopener noreferrer">
                Điều khoản dịch vụ của TikTok
              </a>.
            </li>
          </ul>

          <h2>5. Quyền sở hữu trí tuệ</h2>
          <p>
            Nội dung truyện được sưu tầm, biên tập hoặc đăng tải trên Thiên Các thuộc bản quyền của
            tác giả/đơn vị phát hành gốc. Thiên Các không tuyên bố quyền sở hữu đối với các tác phẩm
            này và tôn trọng quyền của chủ sở hữu bản quyền. Nếu bạn là chủ sở hữu quyền và cho rằng
            nội dung của mình bị sử dụng chưa phù hợp, vui lòng liên hệ với chúng tôi để được xử lý.
          </p>

          <h2>6. Hành vi bị cấm</h2>
          <ul>
            <li>Sao chép, phát tán lại nội dung của Thiên Các nhằm mục đích thương mại trái phép.</li>
            <li>Sử dụng công cụ tự động để thu thập dữ liệu (crawl/scrape) trái phép.</li>
            <li>Giả mạo danh tính, can thiệp vào hệ thống hoặc gây gián đoạn dịch vụ.</li>
            <li>Đăng tải, chia sẻ nội dung vi phạm pháp luật hoặc chính sách của TikTok khi sử dụng tính năng chia sẻ.</li>
          </ul>

          <h2>7. Miễn trừ trách nhiệm</h2>
          <p>
            Dịch vụ được cung cấp trên cơ sở &quot;nguyên trạng&quot;. Chúng tôi không đảm bảo dịch vụ
            luôn hoạt động liên tục, không lỗi hoặc không bị gián đoạn. Trong phạm vi pháp luật cho
            phép, Thiên Các không chịu trách nhiệm cho các thiệt hại gián tiếp phát sinh từ việc sử
            dụng dịch vụ.
          </p>

          <h2>8. Thay đổi điều khoản</h2>
          <p>
            Chúng tôi có thể cập nhật Điều khoản sử dụng theo thời gian. Phiên bản mới nhất luôn được
            đăng tại trang này kèm ngày cập nhật. Việc tiếp tục sử dụng dịch vụ sau khi thay đổi đồng
            nghĩa với việc bạn chấp nhận các điều khoản đã cập nhật.
          </p>

          <h2>9. Chấm dứt</h2>
          <p>
            Chúng tôi có quyền tạm ngưng hoặc chấm dứt quyền truy cập của tài khoản vi phạm điều khoản
            này. Bạn có thể ngừng sử dụng dịch vụ hoặc hủy liên kết tài khoản TikTok bất kỳ lúc nào.
          </p>

          <h2>10. Liên hệ</h2>
          <p>
            Mọi thắc mắc về Điều khoản sử dụng, vui lòng liên hệ qua email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>

      <footer className="tvc-footer">
        <div>Thiên Các · Nơi vạn quyển hội tụ</div>
      </footer>
    </div>
  );
}
