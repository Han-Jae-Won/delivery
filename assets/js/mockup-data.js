/* ============================================
   배달의기수 웹사이트 리뉴얼 - Mockup 데이터
   ============================================ */

const mockupData = {
    // 사용자 데이터
    users: [
        { id: 1, name: "홍길동", email: "hong@example.com", phone: "010-1234-5678", role: "회원", mileage: 25000, orders: 12 },
        { id: 2, name: "김철수", email: "kim@example.com", phone: "010-2345-6789", role: "회원", mileage: 15000, orders: 8 },
        { id: 3, name: "이영희", email: "lee@example.com", phone: "010-3456-7890", role: "회원", mileage: 30000, orders: 15 },
        { id: 4, name: "박민수", email: "park@example.com", phone: "010-4567-8901", role: "법인", mileage: 50000, orders: 25 },
    ],

    // 차량 정보
    vehicles: [
        { id: 1, name: "다마스", type: "소형", width: 110, length: 160, height: 110, basePrice: 15000, image: "damas.png" },
        { id: 2, name: "라보", type: "소형", width: 140, length: 200, height: 120, basePrice: 18000, image: "labo.png" },
        { id: 3, name: "1톤 카고", type: "중형", width: 160, length: 280, height: null, basePrice: 35000, image: "1ton.png" },
        { id: 4, name: "1톤 윙바디", type: "중형", width: 160, length: 280, height: 190, basePrice: 40000, image: "1ton-wing.png" },
        { id: 5, name: "2.5톤 카고", type: "대형", width: 180, length: 430, height: null, basePrice: 60000, image: "2.5ton.png" },
        { id: 6, name: "2.5톤 윙바디", type: "대형", width: 180, length: 430, height: 215, basePrice: 70000, image: "2.5ton-wing.png" },
        { id: 7, name: "5톤 윙바디", type: "대형", width: 230, length: 620, height: 235, basePrice: 120000, image: "5ton-wing.png" },
        { id: 8, name: "오토바이", type: "퀵", width: null, length: null, height: null, basePrice: 10000, image: "bike.png" },
    ],

    // 주문 데이터
    orders: [
        {
            id: 1001,
            userId: 1,
            userName: "홍길동",
            vehicle: "1톤 카고",
            from: "서울시 강남구 테헤란로 123",
            to: "서울시 송파구 올림픽로 456",
            distance: 12.5,
            price: 45000,
            status: "배송완료",
            paymentMethod: "카드",
            createdAt: "2025-11-01 14:30",
            completedAt: "2025-11-01 16:15",
            driverName: "기사 A",
            driverPhone: "010-9999-1111"
        },
        {
            id: 1002,
            userId: 1,
            userName: "홍길동",
            vehicle: "오토바이",
            from: "서울시 강남구 선릉로 789",
            to: "서울시 강남구 역삼동 101",
            distance: 3.2,
            price: 12000,
            status: "배송중",
            paymentMethod: "마일리지",
            createdAt: "2025-11-03 10:20",
            estimatedTime: "2025-11-03 11:00",
            driverName: "기사 B",
            driverPhone: "010-9999-2222"
        },
        {
            id: 1003,
            userId: 2,
            userName: "김철수",
            vehicle: "다마스",
            from: "인천시 연수구 송도과학로 200",
            to: "서울시 마포구 월드컵로 300",
            distance: 45.8,
            price: 65000,
            status: "배송대기",
            paymentMethod: "카드",
            createdAt: "2025-11-03 13:00",
            estimatedTime: "2025-11-03 15:30"
        },
    ],

    // 대시보드 통계
    dashboard: {
        stats: {
            todayOrders: 156,
            totalOrders: 4523,
            activeDrivers: 48,
            revenue: 15600000,
            avgDeliveryTime: 42
        },
        recentActivity: [
            { id: 1, type: "order", message: "새 배송 주문이 접수되었습니다", time: "5분 전", user: "홍길동" },
            { id: 2, type: "delivery", message: "배송이 완료되었습니다", time: "12분 전", orderId: "1001" },
            { id: 3, type: "signup", message: "새 회원이 가입했습니다", time: "1시간 전", user: "최민정" },
            { id: 4, type: "payment", message: "결제가 완료되었습니다", time: "2시간 전", amount: 45000 },
        ],
        orderTrend: [
            { date: "11/27", orders: 142 },
            { date: "11/28", orders: 158 },
            { date: "11/29", orders: 165 },
            { date: "11/30", orders: 149 },
            { date: "12/01", orders: 171 },
            { date: "12/02", orders: 183 },
            { date: "12/03", orders: 156 },
        ]
    },

    // 마일리지 히스토리
    mileageHistory: [
        { id: 1, type: "적립", amount: 5000, description: "배송 주문 적립 (주문번호: 1001)", date: "2025-11-01" },
        { id: 2, type: "사용", amount: -12000, description: "배송 주문 결제 사용", date: "2025-11-03" },
        { id: 3, type: "적립", amount: 3500, description: "배송 주문 적립 (주문번호: 998)", date: "2025-10-28" },
        { id: 4, type: "적립", amount: 4200, description: "배송 주문 적립 (주문번호: 985)", date: "2025-10-25" },
    ],

    // 카드 정보
    cards: [
        { id: 1, bankName: "신한카드", last4: "1234", expiry: "12/26", isDefault: true },
        { id: 2, bankName: "KB국민카드", last4: "5678", expiry: "06/27", isDefault: false },
        { id: 3, bankName: "삼성카드", last4: "9012", expiry: "09/25", isDefault: false },
    ],

    // 자주 사용하는 주소
    savedAddresses: [
        { id: 1, label: "집", address: "서울시 강남구 테헤란로 123, 에이스빌딩 5층", phone: "010-1234-5678" },
        { id: 2, label: "회사", address: "서울시 강남구 역삼동 101, 스타타워 10층", phone: "02-123-4567" },
        { id: 3, label: "창고", address: "인천시 연수구 송도과학로 200, 물류센터", phone: "032-345-6789" },
    ],

    // 공지사항
    notices: [
        { id: 1, title: "추석 연휴 배송 안내", content: "추석 연휴 기간 동안 배송 서비스 이용 안내...", date: "2025-09-20", views: 1245 },
        { id: 2, title: "결제 시스템 업데이트 완료", content: "카카오페이, 네이버페이 추가...", date: "2025-10-15", views: 856 },
        { id: 3, title: "신규 차량 추가 안내", content: "5톤 플러스 축차 윙바디 추가...", date: "2025-10-30", views: 632 },
    ],

    // FAQ
    faqs: [
        { id: 1, category: "배송", question: "배송 신청은 어떻게 하나요?", answer: "홈페이지 상단의 '배송신청하기' 버튼을 클릭하시면 됩니다..." },
        { id: 2, category: "결제", question: "어떤 결제 수단을 사용할 수 있나요?", answer: "신용카드, 카카오페이, 네이버페이, 마일리지를 사용하실 수 있습니다..." },
        { id: 3, category: "마일리지", question: "마일리지는 어떻게 적립되나요?", answer: "주문 금액의 10%가 자동으로 적립됩니다..." },
        { id: 4, category: "배송", question: "배송 취소는 가능한가요?", answer: "배송 대기 상태에서는 무료 취소 가능합니다..." },
    ],

    // 리뷰/후기
    reviews: [
        { id: 1, userName: "홍길동", rating: 5, comment: "빠르고 안전하게 배송해주셨어요. 감사합니다!", date: "2025-11-01", orderId: 1001 },
        { id: 2, userName: "김철수", rating: 4, comment: "친절하고 좋았습니다. 다음에도 이용하겠습니다.", date: "2025-10-28", orderId: 998 },
        { id: 3, userName: "이영희", rating: 5, comment: "시간 약속을 잘 지켜주셔서 좋았어요.", date: "2025-10-25", orderId: 985 },
    ],

    // 실시간 요금 계산 샘플
    priceEstimate: {
        basePrice: 35000,
        distanceCharge: 15000,
        timeCharge: 5000,
        totalPrice: 55000,
        estimatedTime: 45,
        distance: 25.5
    }
};

// 데이터 접근 헬퍼 함수
function getMockupData(entity, id = null) {
    if (!mockupData[entity]) {
        console.warn(`Entity "${entity}" not found in mockup data`);
        return null;
    }

    if (id !== null) {
        if (Array.isArray(mockupData[entity])) {
            return mockupData[entity].find(item => item.id === id) || null;
        }
        return null;
    }

    return mockupData[entity];
}

// 데이터 필터링 함수
function filterMockupData(entity, filterFn) {
    const data = getMockupData(entity);
    if (Array.isArray(data)) {
        return data.filter(filterFn);
    }
    return [];
}

// 데이터 정렬 함수
function sortMockupData(entity, sortKey, descending = false) {
    const data = getMockupData(entity);
    if (Array.isArray(data)) {
        return [...data].sort((a, b) => {
            if (descending) {
                return b[sortKey] > a[sortKey] ? 1 : -1;
            }
            return a[sortKey] > b[sortKey] ? 1 : -1;
        });
    }
    return [];
}

// 현재 사용자 (로그인된 것으로 가정)
const currentUser = mockupData.users[0];

// 전역으로 export (모듈 시스템 없이 사용)
window.mockupData = mockupData;
window.getMockupData = getMockupData;
window.filterMockupData = filterMockupData;
window.sortMockupData = sortMockupData;
window.currentUser = currentUser;

console.log('✅ Mockup data loaded successfully');
console.log(`📊 Available entities:`, Object.keys(mockupData));
