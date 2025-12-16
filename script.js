// Demo məlumatlar
let demoData = {
    teachers: [
        { id: 1, email: "teacher@kurs.com", name: "Əli Hüseynov", password: "123456", joinDate: "2024-01-01" },
        { id: 2, email: "muellim@kurs.com", name: "Aygün Məmmədova", password: "123456", joinDate: "2024-01-05" }
    ],
    students: [
        { id: 1, email: "student@kurs.com", name: "Kamran Əliyev", password: "123456", joinDate: "2024-01-10" },
        { id: 2, email: "telebe@kurs.com", name: "Leyla Qasımova", password: "123456", joinDate: "2024-01-12" }
    ],
    admins: [
        { id: 1, email: "admin@kurs.com", name: "Admin İstifadəçi", password: "123456" }
    ],
    lessons: [
        { 
            id: 1, 
            title: "JavaScript Əsasları", 
            teacherId: 1, 
            teacherName: "Əli Hüseynov",
            teacherEmail: "teacher@kurs.com",
            videoLink: "https://www.youtube.com/watch?v=W6NZfCO5SIk",
            fileLink: "https://example.com/js-ders.pdf",
            date: "2024-01-15",
            description: "JavaScript dilinin əsas konseptləri, dəyişənlər, operatorlar və funksiyalar.",
            views: 45,
            createdAt: "2024-01-14T10:30:00"
        },
        { 
            id: 2, 
            title: "HTML & CSS Dərsləri", 
            teacherId: 2, 
            teacherName: "Aygün Məmmədova",
            teacherEmail: "muellim@kurs.com",
            videoLink: "https://vimeo.com/456789",
            fileLink: "https://example.com/html-css.pptx",
            date: "2024-01-10",
            description: "Veb dizaynın əsasları, HTML strukturu və CSS stil vermə texnikaları.",
            views: 32,
            createdAt: "2024-01-09T14:20:00"
        },
        { 
            id: 3, 
            title: "React.js Giriş", 
            teacherId: 1, 
            teacherName: "Əli Hüseynov",
            teacherEmail: "teacher@kurs.com",
            videoLink: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
            fileLink: "https://example.com/react-intro.zip",
            date: "2024-01-20",
            description: "React.js kitabxanasına giriş, komponentlər və state idarəetmə.",
            views: 28,
            createdAt: "2024-01-19T09:15:00"
        }
    ],
    qualityReports: [
        { lessonId: 1, teacherName: "Əli Hüseynov", quality: "good", date: "2024-01-16", comment: "Əla izah" },
        { lessonId: 2, teacherName: "Aygün Məmmədova", quality: "medium", date: "2024-01-11", comment: "Yaxşı anlatım" },
        { lessonId: 3, teacherName: "Əli Hüseynov", quality: "good", date: "2024-01-21", comment: "Müasir nümunələr" }
    ]
};

// Cari istifadəçi
let currentUser = null;

// Elementlər
const pages = {
    login: document.getElementById('loginPage'),
    teacher: document.getElementById('teacherPanel'),
    student: document.getElementById('studentPanel'),
    admin: document.getElementById('adminPanel')
};

const navbar = document.getElementById('navbar');
const lessonModal = document.getElementById('lessonModal');
const editLessonModal = document.getElementById('editLessonModal');
const notificationModal = document.getElementById('notificationModal');

// İnitialization
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
});

// Tətbiqi başlat
function initApp() {
    // LocalStorage-dan məlumatları yüklə
    loadFromLocalStorage();
    
    // Giriş sahələrini doldur
    document.getElementById('loginEmail').value = 'student@kurs.com';
    document.getElementById('loginPassword').value = '123456';
    document.getElementById('lessonDate').value = new Date().toISOString().split('T')[0];
}

// Event listener-ləri qur
function setupEventListeners() {
    // Giriş düyməsi
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    
    // Enter düyməsi ilə daxil olma
    document.getElementById('loginPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleLogin();
    });
    
    // Çıxış düyməsi
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Dərs əlavə etmə
    document.getElementById('uploadLessonBtn').addEventListener('click', handleAddLesson);
    
    // Formu təmizləmə
    document.getElementById('clearFormBtn').addEventListener('click', clearLessonForm);
    
    // Modal bağlama
    document.querySelector('.close-modal').addEventListener('click', () => lessonModal.classList.add('hidden'));
    document.querySelector('.close-edit-modal').addEventListener('click', () => editLessonModal.classList.add('hidden'));
    
    // Edit modal düymələri
    document.getElementById('updateLessonBtn').addEventListener('click', handleUpdateLesson);
    document.getElementById('deleteLessonBtn').addEventListener('click', handleDeleteLesson);
    document.getElementById('cancelEditBtn').addEventListener('click', () => editLessonModal.classList.add('hidden'));
    
    // Bildiriş modal düymələri
    document.getElementById('notificationConfirm').addEventListener('click', confirmAction);
    document.getElementById('notificationCancel').addEventListener('click', cancelAction);
    
    // Xarici kliklə modal bağlama
    window.addEventListener('click', function(event) {
        if (event.target === lessonModal) lessonModal.classList.add('hidden');
        if (event.target === editLessonModal) editLessonModal.classList.add('hidden');
        if (event.target === notificationModal) notificationModal.classList.add('hidden');
    });
}

// Giriş handler-i
function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;
    
    if (!email || !password) {
        showNotification('Xəta', 'Zəhmət olmasa bütün sahələri doldurun!');
        return;
    }
    
    let user = null;
    
    if (role === 'teacher') {
        user = demoData.teachers.find(t => t.email === email && t.password === password);
    } else if (role === 'student') {
        user = demoData.students.find(s => s.email === email && s.password === password);
    } else if (role === 'admin') {
        user = demoData.admins.find(a => a.email === email && a.password === password);
    }
    
    if (user) {
        currentUser = { ...user, role };
        saveToLocalStorage();
        loginSuccess();
    } else {
        showNotification('Xəta', 'Email və ya şifrə yanlışdır!');
    }
}

// Uğurlu giriş
function loginSuccess() {
    pages.login.classList.add('hidden');
    navbar.classList.remove('hidden');
    
    // Navbar məlumatlarını güncəllə
    document.getElementById('userRole').textContent = 
        currentUser.role === 'teacher' ? 'Müəllim' : 
        currentUser.role === 'student' ? 'Tələbə' : 'Admin';
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('currentPanelTitle').textContent = 
        currentUser.role === 'teacher' ? 'Müəllim Paneli' :
        currentUser.role === 'student' ? 'Tələbə Paneli' : 'Admin Paneli';
    
    showUserPanel();
}

// İstifadəçi panelini göstər
function showUserPanel() {
    Object.values(pages).forEach(page => {
        if (page.id !== 'loginPage') page.classList.add('hidden');
    });
    
    if (currentUser.role === 'teacher') {
        pages.teacher.classList.remove('hidden');
        loadTeacherLessons();
        setupTeacherSearch();
    } else if (currentUser.role === 'student') {
        pages.student.classList.remove('hidden');
        loadStudentLessons();
        setupStudentSearch();
    } else if (currentUser.role === 'admin') {
        pages.admin.classList.remove('hidden');
        loadAdminDashboard();
    }
}

// Müəllim dərslərini yüklə
function loadTeacherLessons() {
    const container = document.getElementById('teacherLessonsList');
    const teacherLessons = demoData.lessons
        .filter(lesson => lesson.teacherId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    container.innerHTML = '';
    
    if (teacherLessons.length === 0) {
        container.innerHTML = '<div class="no-data">Hələ dərs yükləməmisiniz. Yuxarıdakı formdan yeni dərs əlavə edin.</div>';
        return;
    }
    
    teacherLessons.forEach(lesson => {
        const lessonElement = createTeacherLessonElement(lesson);
        container.appendChild(lessonElement);
    });
}

// Tələbə dərslərini yüklə
function loadStudentLessons() {
    const container = document.getElementById('studentLessonsList');
    const recentContainer = document.getElementById('recentLessons');
    const popularContainer = document.getElementById('popularLessons');
    
    container.innerHTML = '';
    recentContainer.innerHTML = '';
    popularContainer.innerHTML = '';
    
    // Bütün dərslər (ən yeni)
    const sortedLessons = [...demoData.lessons].sort((a, b) => new Date(b.date) - new Date(a.date));
    sortedLessons.forEach(lesson => {
        const lessonElement = createStudentLessonElement(lesson);
        container.appendChild(lessonElement);
    });
    
    // Son 3 dərs
    const recentLessons = sortedLessons.slice(0, 3);
    recentLessons.forEach(lesson => {
        const lessonElement = createStudentLessonElement(lesson);
        recentContainer.appendChild(lessonElement);
    });
    
    // Ən çox baxılan 3 dərs
    const popularLessons = [...demoData.lessons]
        .sort((a, b) => b.views - a.views)
        .slice(0, 3);
    
    popularLessons.forEach(lesson => {
        const lessonElement = createStudentLessonElement(lesson);
        popularContainer.appendChild(lessonElement);
    });
}

// Admin panelini yüklə
function loadAdminDashboard() {
    // Statistikalar
    document.getElementById('totalTeachers').textContent = demoData.teachers.length;
    document.getElementById('totalStudents').textContent = demoData.students.length;
    document.getElementById('totalLessons').textContent = demoData.lessons.length;
    
    // Keyfiyyət nəzarəti
    loadQualityReports();
    
    // Müəllim fəaliyyəti
    loadTeacherActivity();
}

// Keyfiyyət hesabatlarını yüklə
function loadQualityReports() {
    const container = document.getElementById('qualityControlList');
    container.innerHTML = '';
    
    demoData.qualityReports.forEach(report => {
        const lesson = demoData.lessons.find(l => l.id === report.lessonId);
        if (!lesson) return;
        
        const badgeClass = `badge-${report.quality}`;
        const qualityText = report.quality === 'good' ? 'Yaxşı' : 
                           report.quality === 'medium' ? 'Orta' : 'Zəif';
        
        const element = document.createElement('div');
        element.className = 'quality-item';
        element.innerHTML = `
            <div>
                <h4>${lesson.title}</h4>
                <p><strong>Müəllim:</strong> ${report.teacherName} | 
                   <strong>Tarix:</strong> ${formatDate(report.date)}</p>
                <p><small>${report.comment || 'Şərh yoxdur'}</small></p>
            </div>
            <span class="quality-badge ${badgeClass}">${qualityText}</span>
        `;
        container.appendChild(element);
    });
}

// Müəllim fəaliyyətini yüklə
function loadTeacherActivity() {
    const table = document.getElementById('teacherActivityTable');
    table.innerHTML = '';
    
    demoData.teachers.forEach(teacher => {
        const teacherLessons = demoData.lessons.filter(l => l.teacherId === teacher.id);
        const lastLesson = teacherLessons.length > 0 
            ? teacherLessons.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
            : null;
        
        const statusClass = teacherLessons.length > 2 ? 'badge-good' : 
                           teacherLessons.length > 0 ? 'badge-medium' : 'badge-poor';
        const statusText = teacherLessons.length > 2 ? 'Aktiv' : 
                          teacherLessons.length > 0 ? 'Orta' : 'Qeyri-aktiv';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${teacher.name}</td>
            <td>${teacher.email}</td>
            <td>${lastLesson ? lastLesson.title : 'Dərs yoxdur'}</td>
            <td>${teacherLessons.length}</td>
            <td><span class="quality-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn-small" onclick="viewTeacherLessons(${teacher.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-small" onclick="editTeacher(${teacher.id})">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        `;
        table.appendChild(row);
    });
}

// Müəllim dərs elementi yarat
function createTeacherLessonElement(lesson) {
    const element = document.createElement('div');
    element.className = 'lesson-item';
    element.innerHTML = `
        <div class="lesson-info">
            <h4>${lesson.title}</h4>
            <div class="lesson-meta">
                <span><i class="far fa-calendar"></i> ${formatDate(lesson.date)}</span>
                <span><i class="far fa-eye"></i> ${lesson.views} baxış</span>
            </div>
            <p class="lesson-desc">${lesson.description.substring(0, 80)}...</p>
        </div>
        <div class="lesson-actions">
            <button class="action-btn view-btn" onclick="viewLesson(${lesson.id})">
                <i class="fas fa-eye"></i> Bax
            </button>
            <button class="action-btn edit-btn" onclick="editLesson(${lesson.id})">
                <i class="fas fa-edit"></i> Redaktə
            </button>
            <button class="action-btn delete-btn" onclick="showDeleteConfirm(${lesson.id})">
                <i class="fas fa-trash"></i> Sil
            </button>
        </div>
    `;
    return element;
}

// Tələbə dərs elementi yarat
function createStudentLessonElement(lesson) {
    const element = document.createElement('div');
    element.className = 'lesson-item';
    element.innerHTML = `
        <div class="lesson-info">
            <h4>${lesson.title}</h4>
            <div class="lesson-meta">
                <span><i class="fas fa-chalkboard-teacher"></i> ${lesson.teacherName}</span>
                <span><i class="far fa-calendar"></i> ${formatDate(lesson.date)}</span>
                <span><i class="far fa-eye"></i> ${lesson.views} baxış</span>
            </div>
            <p class="lesson-desc">${lesson.description.substring(0, 100)}...</p>
        </div>
        <button class="action-btn view-btn" onclick="viewLesson(${lesson.id})">
            <i class="fas fa-play-circle"></i> İzlə
        </button>
    `;
    return element;
}

// Dərs əlavə et
function handleAddLesson() {
    const title = document.getElementById('lessonName').value.trim();
    const videoLink = document.getElementById('videoLink').value.trim();
    const fileLink = document.getElementById('lessonFile').value.trim();
    const date = document.getElementById('lessonDate').value;
    const description = document.getElementById('lessonDescription').value.trim();
    
    if (!title || !videoLink || !date) {
        showNotification('Xəta', 'Dərs adı, video linki və tarix mütləqdir!');
        return;
    }
    
    const newLesson = {
        id: demoData.lessons.length > 0 ? Math.max(...demoData.lessons.map(l => l.id)) + 1 : 1,
        title: title,
        teacherId: currentUser.id,
        teacherName: currentUser.name,
        teacherEmail: currentUser.email,
        videoLink: videoLink,
        fileLink: fileLink || '#',
        date: date,
        description: description || 'Dərs haqqında məlumat',
        views: 0,
        createdAt: new Date().toISOString()
    };
    
    demoData.lessons.push(newLesson);
    
    // Keyfiyyət hesabatı əlavə et
    demoData.qualityReports.push({
        lessonId: newLesson.id,
        teacherName: currentUser.name,
        quality: 'good',
        date: new Date().toISOString().split('T')[0],
        comment: 'Yeni əlavə edilmiş dərs'
    });
    
    saveToLocalStorage();
    clearLessonForm();
    loadTeacherLessons();
    
    showNotification('Uğurlu', 'Dərs uğurla əlavə edildi!');
}

// Dərs formunu təmizlə
function clearLessonForm() {
    document.getElementById('lessonName').value = '';
    document.getElementById('videoLink').value = '';
    document.getElementById('lessonFile').value = '';
    document.getElementById('lessonDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('lessonDescription').value = '';
}

// Dərsə bax
function viewLesson(lessonId) {
    const lesson = demoData.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    // Baxış sayını artır
    lesson.views++;
    saveToLocalStorage();
    
    // Modal məlumatlarını doldur
    document.getElementById('modalLessonTitle').textContent = lesson.title;
    document.getElementById('modalTeacher').textContent = lesson.teacherName;
    document.getElementById('modalDate').textContent = formatDate(lesson.date);
    document.getElementById('modalVideoLink').href = lesson.videoLink;
    document.getElementById('modalVideoLink').textContent = 'Videoya keçid';
    document.getElementById('modalFileLink').href = lesson.fileLink;
    document.getElementById('modalDescription').textContent = lesson.description;
    
    lessonModal.classList.remove('hidden');
    
    // Yenilə
    if (currentUser.role === 'student') loadStudentLessons();
}

// Dərsi redaktə etmək üçün modal aç
function editLesson(lessonId) {
    const lesson = demoData.lessons.find(l => l.id === lessonId);
    if (!lesson || lesson.teacherId !== currentUser.id) {
        showNotification('Xəta', 'Bu dərsi redaktə edə bilməzsiniz!');
        return;
    }
    
    document.getElementById('editLessonId').value = lesson.id;
    document.getElementById('editLessonName').value = lesson.title;
    document.getElementById('editVideoLink').value = lesson.videoLink;
    document.getElementById('editFileLink').value = lesson.fileLink;
    document.getElementById('editLessonDate').value = lesson.date;
    document.getElementById('editLessonDescription').value = lesson.description;
    
    editLessonModal.classList.remove('hidden');
}

// Dərs redaktəsini saxla
function handleUpdateLesson() {
    const lessonId = parseInt(document.getElementById('editLessonId').value);
    const lessonIndex = demoData.lessons.findIndex(l => l.id === lessonId);
    
    if (lessonIndex === -1) return;
    
    demoData.lessons[lessonIndex] = {
        ...demoData.lessons[lessonIndex],
        title: document.getElementById('editLessonName').value.trim(),
        videoLink: document.getElementById('editVideoLink').value.trim(),
        fileLink: document.getElementById('editFileLink').value.trim(),
        date: document.getElementById('editLessonDate').value,
        description: document.getElementById('editLessonDescription').value.trim()
    };
    
    saveToLocalStorage();
    loadTeacherLessons();
    editLessonModal.classList.add('hidden');
    
    showNotification('Uğurlu', 'Dərs uğurla yeniləndi!');
}

// Silmə təsdiqini göstər
let lessonToDelete = null;
function showDeleteConfirm(lessonId) {
    lessonToDelete = lessonId;
    const lesson = demoData.lessons.find(l => l.id === lessonId);
    
    showNotification(
        'Dərsi sil',
        `"${lesson.title}" adlı dərsi silmək istədiyinizə əminsiniz? Bu əməliyyat geri qaytarıla bilməz.`,
        'delete'
    );
}

// Dərsi sil
function handleDeleteLesson() {
    if (!lessonToDelete) return;
    
    const lessonIndex = demoData.lessons.findIndex(l => l.id === lessonToDelete);
    if (lessonIndex !== -1) {
        demoData.lessons.splice(lessonIndex, 1);
        
        // Keyfiyyət hesabatlarını da sil
        demoData.qualityReports = demoData.qualityReports.filter(r => r.lessonId !== lessonToDelete);
        
        saveToLocalStorage();
        loadTeacherLessons();
        
        if (editLessonModal.classList.contains('hidden')) {
            editLessonModal.classList.add('hidden');
        }
        
        showNotification('Uğurlu', 'Dərs uğurla silindi!');
    }
    
    lessonToDelete = null;
    notificationModal.classList.add('hidden');
}

// Müəllim axtarışı
function setupTeacherSearch() {
    const searchInput = document.getElementById('searchTeacherLesson');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const lessons = document.querySelectorAll('#teacherLessonsList .lesson-item');
        
        lessons.forEach(lesson => {
            const title = lesson.querySelector('h4').textContent.toLowerCase();
            const desc = lesson.querySelector('.lesson-desc').textContent.toLowerCase();
            const date = lesson.querySelector('.lesson-meta').textContent.toLowerCase();
            
            const matches = title.includes(searchTerm) || desc.includes(searchTerm) || date.includes(searchTerm);
            lesson.style.display = matches ? 'flex' : 'none';
        });
    });
}

// Tələbə axtarışı
function setupStudentSearch() {
    const searchInput = document.getElementById('searchLesson');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const lessons = document.querySelectorAll('#studentLessonsList .lesson-item');
        
        lessons.forEach(lesson => {
            const title = lesson.querySelector('h4').textContent.toLowerCase();
            const teacher = lesson.querySelector('.lesson-meta').textContent.toLowerCase();
            const desc = lesson.querySelector('.lesson-desc').textContent.toLowerCase();
            
            const matches = title.includes(searchTerm) || teacher.includes(searchTerm) || desc.includes(searchTerm);
            lesson.style.display = matches ? 'flex' : 'none';
        });
    });
}

// Admin funksiyaları
function showAllTeachers() {
    let message = 'MÜƏLLİMLƏR:\n\n';
    demoData.teachers.forEach((teacher, index) => {
        const lessonCount = demoData.lessons.filter(l => l.teacherId === teacher.id).length;
        message += `${index + 1}. ${teacher.name} (${teacher.email})\n`;
        message += `   Dərs sayı: ${lessonCount}\n\n`;
    });
    alert(message);
}

function showAllStudents() {
    let message = 'TƏLƏBƏLƏR:\n\n';
    demoData.students.forEach((student, index) => {
        message += `${index + 1}. ${student.name} (${student.email})\n`;
    });
    alert(message);
}

function showAllLessons() {
    let message = 'BÜTÜN DƏRSLƏR:\n\n';
    demoData.lessons.forEach((lesson, index) => {
        message += `${index + 1}. ${lesson.title}\n`;
        message += `   Müəllim: ${lesson.teacherName}\n`;
        message += `   Tarix: ${formatDate(lesson.date)}\n`;
        message += `   Baxış: ${lesson.views}\n\n`;
    });
    alert(message);
}

function viewTeacherLessons(teacherId) {
    const teacher = demoData.teachers.find(t => t.id === teacherId);
    if (!teacher) return;
    
    const teacherLessons = demoData.lessons.filter(l => l.teacherId === teacherId);
    
    let message = `${teacher.name} - DƏRSLƏRİ\n\n`;
    if (teacherLessons.length === 0) {
        message += 'Heç bir dərs yoxdur.';
    } else {
        teacherLessons.forEach((lesson, index) => {
            message += `${index + 1}. ${lesson.title}\n`;
            message += `   Tarix: ${formatDate(lesson.date)}\n`;
            message += `   Baxış: ${lesson.views}\n`;
            message += `   Keyfiyyət: ${demoData.qualityReports.find(r => r.lessonId === lesson.id)?.quality || 'Məlumat yox'}\n\n`;
        });
    }
    alert(message);
}

function editTeacher(teacherId) {
    const teacher = demoData.teachers.find(t => t.id === teacherId);
    if (!teacher) return;
    
    const newName = prompt(`Müəllimin adını dəyişin:`, teacher.name);
    if (newName && newName.trim() !== '') {
        teacher.name = newName.trim();
        
        // Müəllimin dərslərində də adı yenilə
        demoData.lessons.forEach(lesson => {
            if (lesson.teacherId === teacherId) {
                lesson.teacherName = newName.trim();
            }
        });
        
        saveToLocalStorage();
        loadAdminDashboard();
        showNotification('Uğurlu', 'Müəllim məlumatları yeniləndi!');
    }
}

function addNewTeacher() {
    const email = prompt('Yeni müəllimin email ünvanını daxil edin:');
    if (!email || !email.includes('@')) {
        showNotification('Xəta', 'Düzgün email ünvanı daxil edin!');
        return;
    }
    
    const name = prompt('Yeni müəllimin ad və soyadını daxil edin:');
    if (!name || name.trim() === '') {
        showNotification('Xəta', 'Ad daxil edilməlidir!');
        return;
    }
    
    const newTeacher = {
        id: demoData.teachers.length > 0 ? Math.max(...demoData.teachers.map(t => t.id)) + 1 : 1,
        email: email.trim(),
        name: name.trim(),
        password: '123456', // Default şifrə
        joinDate: new Date().toISOString().split('T')[0]
    };
    
    demoData.teachers.push(newTeacher);
    saveToLocalStorage();
    loadAdminDashboard();
    
    showNotification('Uğurlu', 'Yeni müəllim əlavə edildi!\nDefault şifrə: 123456');
}

function clearAllData() {
    if (confirm('BÜTÜN MƏLUMATLARI SİLMƏK İSTƏDİYİNİZƏ ƏMİNSİNİZ?\n\nBu əməliyyat bütün dərsləri, müəllimləri və tələbələri siləcək (adminlər saxlanılacaq). Bu əməliyyat geri qaytarıla bilməz!')) {
        demoData.lessons = [];
        demoData.qualityReports = [];
        demoData.teachers = [
            { id: 1, email: "teacher@kurs.com", name: "Əli Hüseynov", password: "123456", joinDate: "2024-01-01" },
            { id: 2, email: "muellim@kurs.com", name: "Aygün Məmmədova", password: "123456", joinDate: "2024-01-05" }
        ];
        demoData.students = [
            { id: 1, email: "student@kurs.com", name: "Kamran Əliyev", password: "123456", joinDate: "2024-01-10" },
            { id: 2, email: "telebe@kurs.com", name: "Leyla Qasımova", password: "123456", joinDate: "2024-01-12" }
        ];
        
        saveToLocalStorage();
        loadAdminDashboard();
        showNotification('Uğurlu', 'Bütün məlumatlar təmizləndi!\nDemo hesablar geri qaytarıldı.');
    }
}

// Bildiriş göstər
let pendingAction = null;
function showNotification(title, message, actionType = null) {
    document.getElementById('notificationTitle').textContent = title;
    document.getElementById('notificationMessage').textContent = message;
    
    if (actionType === 'delete') {
        pendingAction = 'delete';
        document.getElementById('notificationConfirm').style.display = 'block';
        document.getElementById('notificationCancel').style.display = 'block';
    } else {
        pendingAction = null;
        document.getElementById('notificationConfirm').style.display = 'none';
        document.getElementById('notificationCancel').style.display = 'block';
        document.getElementById('notificationCancel').textContent = 'Bağla';
    }
    
    notificationModal.classList.remove('hidden');
}

// Bildiriş təsdiqi
function confirmAction() {
    if (pendingAction === 'delete') {
        handleDeleteLesson();
    }
    notificationModal.classList.add('hidden');
}

// Bildiriş ləğvi
function cancelAction() {
    pendingAction = null;
    lessonToDelete = null;
    notificationModal.classList.add('hidden');
}

// Çıxış
function handleLogout() {
    currentUser = null;
    
    Object.values(pages).forEach(page => page.classList.add('hidden'));
    navbar.classList.add('hidden');
    pages.login.classList.remove('hidden');
    
    // Formu təmizlə
    document.getElementById('loginEmail').value = 'student@kurs.com';
    document.getElementById('loginPassword').value = '123456';
}

// Tarixi formatla
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('az-AZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// LocalStorage funksiyaları
function saveToLocalStorage() {
    localStorage.setItem('kursSystemData', JSON.stringify(demoData));
    localStorage.setItem('kursCurrentUser', JSON.stringify(currentUser));
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('kursSystemData');
    const savedUser = localStorage.getItem('kursCurrentUser');
    
    if (savedData) {
        demoData = JSON.parse(savedData);
    }
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        if (currentUser) {
            loginSuccess();
        }
    }
}