import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../../assets/styles/News.css';

import imgFamilyTrip from '../../assets/images/family_trip.png';
import imgMoonFestival from '../../assets/images/moonfertival.jpg';
import imgOld from '../../assets/images/old.jpg';
import img29 from '../../assets/images/29.jpg';

const newsData = [
    {
        id: 1,
        image: imgFamilyTrip,
        title: 'Đồng Hương Sông Lam – Cùng gia đình tận hưởng những chuyến đi trọn vẹn',
        date: '10 Tháng 5, 2026',
        category: 'Dịch vụ',
        content: `
            <p>Đồng Hương Sông Lam tự hào là người bạn đồng hành tin cậy của mọi gia đình Việt trên những chuyến hành trình từ Nghệ An đi Hà Nội và ngược lại. Chúng tôi hiểu rằng, mỗi chuyến đi không chỉ là việc di chuyển, mà là sự trải nghiệm, niềm vui đoàn viên và sự an tâm tuyệt đối.</p>
            <p><strong>Tại sao chọn Đồng Hương Sông Lam?</strong></p>
            <ul>
                <li><strong>An toàn:</strong> Đội ngũ tài xế giàu kinh nghiệm, hệ thống xe được bảo dưỡng định kỳ khắt khe nhất.</li>
                <li><strong>Tiện nghi:</strong> Không gian nội thất hiện đại, ghế nằm êm ái, wifi tốc độ cao và đầy đủ tiện ích đi kèm.</li>
                <li><strong>Dịch vụ chu đáo:</strong> Nhân viên phục vụ tận tâm, lịch sự, luôn sẵn sàng hỗ trợ khách hàng 24/7.</li>
            </ul>
            <p>Với slogan <em>"Cùng gia đình tận hưởng những chuyến đi"</em>, chúng tôi cam kết mang đến chất lượng dịch vụ đẳng cấp nhất để quý khách luôn cảm thấy thoải mái như đang ở trong chính ngôi nhà của mình.</p>
            <p>Hãy liên hệ ngay tổng đài <strong>1900 3088</strong> để đặt chỗ cho chuyến đi tiếp theo của gia đình bạn!</p>
        `,
        tags: ['Dịch vụ', 'Gia đình', 'An toàn', 'Tiện nghi'],
    },
    {
        id: 2,
        image: imgMoonFestival,
        title: 'Đi xe Đồng Hương Sông Lam – Về đón Trung Thu bình an cùng gia đình',
        date: '15 Tháng 9, 2026',
        category: 'Khuyến mãi',
        content: `
            <p>Tết Trung Thu – Tết của sự đoàn viên đang đến gần. Những ánh đèn lồng rực rỡ và hương vị bánh trung thu nồng đượm đang kêu gọi những người con xa quê trở về.</p>
            <p>Thấu hiểu mong muốn đó, Đồng Hương Sông Lam đồng hành cùng hành khách trên hành trình về quê đón Tết Trung Thu bình an và tiết kiệm. Chúng tôi tăng cường thêm 20% số lượng chuyến xe trong tuần lễ cao điểm từ ngày 12/9 đến 18/9.</p>
            <p><strong>Ưu đãi đặc biệt:</strong></p>
            <ul>
                <li>Giảm ngay 10% giá vé cho khách hàng đặt vé khứ hồi.</li>
                <li>Quà tặng bánh trung thu nhỏ xinh cho các em nhỏ đi cùng gia đình trên xe.</li>
                <li>Tham gia nhóm "Đi cùng Đồng Hương Sông Lam" trên Facebook để nhận mã giảm giá 20.000đ.</li>
            </ul>
            <p>Đội ngũ tài xế và nhân viên của chúng tôi cam kết phục vụ tận tâm, mang lại hành trình êm ái nhất để niềm vui đoàn viên thêm trọn vẹn. Chúc quý khách một mùa Trung Thu ấm áp bên những người thân yêu!</p>
        `,
        tags: ['Trung Thu', 'Khuyến mãi', 'Ưu đãi'],
    },
    {
        id: 3,
        image: imgOld,
        title: 'Chào mừng Quốc Tế Người Cao Tuổi – Miễn vé cho hành khách từ 60 tuổi trở lên',
        date: '1 Tháng 10, 2026',
        category: 'Chính sách',
        content: `
            <p>Nhân kỷ niệm Ngày Quốc Tế Người Cao Tuổi (1/10), Nhà xe Đồng Hương Sông Lam trân trọng thông báo triển khai chính sách ưu đãi nhân văn dành riêng cho thế hệ ông bà, cha mẹ.</p>
            <p><strong>Nội dung chính sách:</strong></p>
            <p>Toàn bộ hành khách từ 60 tuổi trở lên sẽ được <strong>miễn phí hoàn toàn (100%)</strong> tiền vé khi di chuyển trên tất cả các tuyến xe của Đồng Hương Sông Lam trong ngày 1/10/2026.</p>
            <p><strong>Lưu ý:</strong></p>
            <ul>
                <li>Hành khách vui lòng mang theo Căn cước công dân để nhân viên đối soát độ tuổi.</li>
                <li>Chính sách áp dụng cho cả vé đặt trước và vé mua trực tiếp tại văn phòng.</li>
                <li>Hệ thống xe giường nằm cao cấp của chúng tôi luôn ưu tiên sắp xếp các vị trí tầng dưới cho người cao tuổi để đảm bảo an toàn và thuận tiện khi di chuyển.</li>
            </ul>
            <p>Đây là hoạt động thường niên của Đồng Hương Sông Lam nhằm tôn vinh giá trị "Kính lão đắc thọ" và mong muốn mang lại niềm vui cho những khách hàng lớn tuổi. Kính chúc quý cụ, quý ông bà luôn mạnh khỏe và có những hành trình bình an.</p>
        `,
        tags: ['Người cao tuổi', 'Miễn vé', 'Nhân văn'],
    },
    {
        id: 4,
        image: img29,
        title: 'Nghỉ Lễ 2/9 – Về quê với cha mẹ nào cùng Đồng Hương Sông Lam',
        date: '2 Tháng 9, 2026',
        category: 'Sự kiện',
        content: `
            <p>Kỳ nghỉ lễ Quốc Khánh 2/9 là dịp để mọi người nghỉ ngơi sau những ngày làm việc vất vả, và cũng là cơ hội tuyệt vời để về quê thăm cha mẹ, sum họp gia đình.</p>
            <p>Để đáp ứng nhu cầu đi lại tăng cao của bà con, Đồng Hương Sông Lam đã lên kế hoạch tăng cường tối đa năng lực vận chuyển trên tuyến Nghệ An – Hà Nội – Nội Bài – Phú Thọ.</p>
            <p><strong>Cam kết dịch vụ mùa lễ:</strong></p>
            <ul>
                <li>Không tăng giá vé trong suốt kỳ nghỉ lễ.</li>
                <li>Đảm bảo mỗi hành khách một giường, không nhồi nhét, không bắt khách dọc đường.</li>
                <li>Hệ thống xe Limousine Cabin và Giường nằm chất lượng cao luôn được kiểm tra kỹ thuật kỹ lưỡng trước khi xuất bến.</li>
            </ul>
            <p>Quý khách nên đặt vé sớm từ 3-5 ngày để chọn được chỗ ngồi ưng ý nhất. Mọi chi tiết xin liên hệ tổng đài 1900 3088 hoặc các số hotline văn phòng. Chúc quý khách một kỳ nghỉ lễ 2/9 thật ý nghĩa và hạnh phúc!</p>
        `,
        tags: ['Quốc Khánh', 'Lễ 2/9', 'Ưu đãi'],
    },
];

const categoryColors = {
    'Sự kiện': '#e74c3c',
    'Khuyến mãi': '#f39c12',
    'Chính sách': '#2980b9',
    'Dịch vụ': '#27ae60',
};

const NewsDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const item = newsData.find((n) => n.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!item) {
        return (
            <div className="news-detail-page">
                <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
                    <h2>Không tìm thấy bài viết</h2>
                    <button onClick={() => navigate('/news')} className="news-back-btn">
                        Quay lại danh sách tin tức
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="news-detail-page">
            <div className="news-detail-header" style={{ backgroundImage: `url(${item.image})` }}>
                <div className="news-detail-header-overlay"></div>
                <div className="container">
                    <span 
                        className="news-detail-category"
                        style={{ background: categoryColors[item.category] }}
                    >
                        {item.category}
                    </span>
                    <h1 className="news-detail-title">{item.title}</h1>
                    <div className="news-detail-meta">
                        <span>📅 {item.date}</span>
                        <span>👤 Tác giả: Ban Biên Tập</span>
                        <span>💬 0 Bình luận</span>
                    </div>
                </div>
            </div>

            <div className="container news-detail-container">
                <div className="news-detail-content-wrap">
                    <div 
                        className="news-detail-content"
                        dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                    
                    <div className="news-detail-footer">
                        <div className="news-detail-tags">
                            <strong>Thẻ:</strong>
                            {item.tags.map(tag => (
                                <span key={tag} className="news-tag">#{tag}</span>
                            ))}
                        </div>
                        <button onClick={() => navigate('/news')} className="news-back-btn">
                            ← Quay lại danh sách tin tức
                        </button>
                    </div>
                </div>

                <aside className="news-detail-sidebar">
                    <div className="sidebar-widget">
                        <h3>Tin liên quan</h3>
                        <div className="related-news-list">
                            {newsData.filter(n => n.id !== item.id).slice(0, 3).map(related => (
                                <div 
                                    key={related.id} 
                                    className="related-item"
                                    onClick={() => navigate(`/news/${related.id}`)}
                                >
                                    <img src={related.image} alt={related.title} />
                                    <div className="related-info">
                                        <h4>{related.title}</h4>
                                        <span>{related.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="sidebar-widget contact-widget">
                        <h3>Hỗ trợ khách hàng</h3>
                        <p>Bạn cần tư vấn thêm về dịch vụ?</p>
                        <div className="contact-info">
                            <p>📞 Hotline: 1900 3088</p>
                            <p>✉️ Email: info@songlam.vn</p>
                        </div>
                        <button onClick={() => navigate('/booking')} className="book-btn">Đặt vé ngay</button>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default NewsDetail;
