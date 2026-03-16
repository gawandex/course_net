// Courses Page JavaScript

// Sample courses data
const coursesData = [
    {
        id: 1,
        title: "Complete Python Programming Masterclass",
        category: "it",
        level: "Beginner",
        instructor: "Dr. Sarah Johnson",
        instructorImage: "https://i.pravatar.cc/40?img=1",
        rating: 4.8,
        duration: "40 hours",
        price: "₹89.99",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop"
    },
    {
        id: 2,
        title: "Data Analytics with Excel & Power BI",
        category: "data",
        level: "Intermediate",
        instructor: "Michael Chen",
        instructorImage: "https://i.pravatar.cc/40?img=5",
        rating: 5.0,
        duration: "35 hours",
        price: "₹79.99",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
        id: 3,
        title: "UI/UX Design Fundamentals",
        category: "design",
        level: "Beginner",
        instructor: "Emily Rodriguez",
        instructorImage: "https://i.pravatar.cc/40?img=9",
        rating: 4.6,
        duration: "28 hours",
        price: "₹69.99",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        title: "Strategic Business Management",
        category: "business",
        level: "Advanced",
        instructor: "Prof. David Miller",
        instructorImage: "https://i.pravatar.cc/40?img=12",
        rating: 4.7,
        duration: "50 hours",
        price: "₹99.99",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        title: "Full Stack Web Development",
        category: "it",
        level: "Intermediate",
        instructor: "Alex Thompson",
        instructorImage: "https://i.pravatar.cc/40?img=3",
        rating: 4.9,
        duration: "60 hours",
        price: "₹119.99",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        title: "Digital Marketing Mastery",
        category: "business",
        level: "Beginner",
        instructor: "Jessica Lee",
        instructorImage: "https://i.pravatar.cc/40?img=8",
        rating: 4.5,
        duration: "32 hours",
        price: "₹74.99",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    },
    {
        id: 7,
        title: "Advanced Machine Learning",
        category: "data",
        level: "Advanced",
        instructor: "Dr. James Wilson",
        instructorImage: "https://i.pravatar.cc/40?img=15",
        rating: 4.9,
        duration: "55 hours",
        price: "₹129.99",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop"
    },
    {
        id: 8,
        title: "Mobile App Development with Flutter",
        category: "it",
        level: "Intermediate",
        instructor: "Maria Garcia",
        instructorImage: "https://i.pravatar.cc/40?img=20",
        rating: 4.7,
        duration: "45 hours",
        price: "₹94.99",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop"
    },
    {
        id: 9,
        title: "Graphic Design & Branding",
        category: "design",
        level: "Beginner",
        instructor: "Sophie Anderson",
        instructorImage: "https://i.pravatar.cc/40?img=25",
        rating: 4.8,
        duration: "30 hours",
        price: "₹69.99",
        image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=400&h=250&fit=crop"
    },
    {
        id: 10,
        title: "Financial Analysis & Investment",
        category: "business",
        level: "Intermediate",
        instructor: "Robert Taylor",
        instructorImage: "https://i.pravatar.cc/40?img=30",
        rating: 4.6,
        duration: "38 hours",
        price: "₹84.99",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=250&fit=crop"
    },
    {
        id: 11,
        title: "Cloud Computing with AWS",
        category: "it",
        level: "Advanced",
        instructor: "Daniel Kim",
        instructorImage: "https://i.pravatar.cc/40?img=35",
        rating: 4.9,
        duration: "52 hours",
        price: "₹114.99",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop"
    },
    {
        id: 12,
        title: "Data Visualization with Tableau",
        category: "data",
        level: "Beginner",
        instructor: "Lisa Brown",
        instructorImage: "https://i.pravatar.cc/40?img=40",
        rating: 4.7,
        duration: "25 hours",
        price: "₹64.99",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    },
    {
        id: 13,
        title: "Motion Graphics & Animation",
        category: "design",
        level: "Intermediate",
        instructor: "Chris Martinez",
        instructorImage: "https://i.pravatar.cc/40?img=45",
        rating: 4.8,
        duration: "42 hours",
        price: "₹89.99",
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=250&fit=crop"
    },
    {
        id: 14,
        title: "Project Management Professional",
        category: "business",
        level: "Advanced",
        instructor: "Amanda White",
        instructorImage: "https://i.pravatar.cc/40?img=50",
        rating: 4.9,
        duration: "48 hours",
        price: "₹109.99",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop"
    },
    {
        id: 15,
        title: "Cybersecurity Fundamentals",
        category: "it",
        level: "Beginner",
        instructor: "Kevin Johnson",
        instructorImage: "https://i.pravatar.cc/40?img=55",
        rating: 4.6,
        duration: "35 hours",
        price: "₹79.99",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
    }
];

let currentCategory = 'all';
let currentLevel = 'all';
let currentSearch = '';

document.addEventListener('DOMContentLoaded', () => {

    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');

    if (categoryParam) {
        currentCategory = categoryParam;
        updateActiveFilter('category', categoryParam);
    }

    if (searchParam) {
        currentSearch = searchParam;
        document.getElementById('courseSearch').value = searchParam;
    }

    setupFilterButtons();
    setupSearch();
    renderCourses();
});

// Scroll Animation Observer
function applyScrollAnimation() {
    const cards = document.querySelectorAll('.course-card');

    cards.forEach(card => {
        card.classList.add('zoom-scroll');
    });

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.zoom-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Setup filter buttons
function setupFilterButtons() {
    document.querySelectorAll('.filter-btn:not(.level-filter)').forEach(btn => {
        btn.addEventListener('click', function() {
            currentCategory = this.getAttribute('data-category');
            updateActiveFilter('category', currentCategory);
            renderCourses();
        });
    });

    document.querySelectorAll('.level-filter').forEach(btn => {
        btn.addEventListener('click', function() {
            currentLevel = this.getAttribute('data-level');
            updateActiveFilter('level', currentLevel);
            renderCourses();
        });
    });
}

function updateActiveFilter(type, value) {
    const selector = type === 'category' ? '.filter-btn:not(.level-filter)' : '.level-filter';
    document.querySelectorAll(selector).forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute(`data-${type}`) === value) {
            btn.classList.add('active');
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('courseSearch');

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderCourses();
    });
}

function filterCourses() {
    return coursesData.filter(course => {
        const matchesCategory = currentCategory === 'all' || course.category === currentCategory;
        const matchesLevel = currentLevel === 'all' || course.level === currentLevel;
        const matchesSearch = !currentSearch ||
            course.title.toLowerCase().includes(currentSearch) ||
            course.instructor.toLowerCase().includes(currentSearch);

        return matchesCategory && matchesLevel && matchesSearch;
    });
}

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="bi bi-star-fill"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="bi bi-star-half"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="bi bi-star"></i>';
    }

    return stars;
}

function renderCourses() {
    const filteredCourses = filterCourses();
    const coursesGrid = document.getElementById('coursesGrid');
    const courseCount = document.getElementById('courseCount');
    const noResults = document.getElementById('noResults');

    courseCount.textContent = filteredCourses.length;

    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="col-lg-4 col-md-6">
            <div class="course-card">
                <div class="course-image">
                    <img src="${course.image}" alt="${course.title}">
                    <span class="course-level badge">${course.level}</span>
                </div>
                <div class="course-content">
                    <div class="course-category">${getCategoryName(course.category)}</div>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-instructor">
                        <img src="${course.instructorImage}" alt="${course.instructor}">
                        <span>${course.instructor}</span>
                    </div>
                    <div class="course-meta">
                        <div class="course-rating">
                            ${generateStars(course.rating)}
                            <span>${course.rating}</span>
                        </div>
                        <div class="course-info">
                            <span><i class="bi bi-clock"></i> ${course.duration}</span>
                        </div>
                    </div>
                    <div class="course-footer">
                        <div class="course-price">${course.price}</div>
                        <a href="course-details.html?id=${course.id}" class="btn btn-primary">Enroll Now</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Apply scroll animation after rendering
    applyScrollAnimation();
}

function getCategoryName(category) {
    const categories = {
        'business': 'Business',
        'it': 'IT & Software',
        'data': 'Data Analytics',
        'design': 'Design'
    };
    return categories[category] || category;
}