
const courses = [
    {
        id: 1,
        title: "Веб-разработка с нуля",
        category: "Программирование",
        teacher: "Алишер Каримов",
        price: 350,
        oldPrice: 500,
        duration: "3 месяца",
        level: "Начальный",
        rating: 4.9,
        students: 1250,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        description: "Научись создавать современные сайты с помощью HTML, CSS и JavaScript.",
        program: ["HTML5 и структура сайта", "CSS3 и адаптивный дизайн", "JavaScript", "Создание проекта"]
    },
    {
        id: 2,
        title: "UI/UX дизайн",
        category: "Дизайн",
        teacher: "Мадина Саидова",
        price: 280,
        oldPrice: 400,
        duration: "2 месяца",
        level: "Начальный",
        rating: 4.8,
        students: 850,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
        description: "Изучи дизайн интерфейсов и научись проектировать красивые приложения.",
        program: ["Основы дизайна", "Цвет и типографика", "Figma", "Создание интерфейса"]
    },
    {
        id: 3,
        title: "Python программирование",
        category: "Программирование",
        teacher: "Фаррух Нуров",
        price: 400,
        oldPrice: 550,
        duration: "4 месяца",
        level: "Начальный",
        rating: 5.0,
        students: 1500,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
        description: "Освой Python и научись писать программы с нуля.",
        program: ["Основы Python", "Переменные и функции", "Работа с файлами", "Практические проекты"]
    },
    {
        id: 4,
        title: "Digital Marketing",
        category: "Маркетинг",
        teacher: "Зарина Абдуллоева",
        price: 250,
        oldPrice: 350,
        duration: "2 месяца",
        level: "Средний",
        rating: 4.7,
        students: 700,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
        description: "Изучи интернет-маркетинг и продвижение бизнеса.",
        program: ["Основы маркетинга", "Социальные сети", "Реклама", "Аналитика"]
    },
    {
        id: 5,
        title: "Бизнес и предпринимательство",
        category: "Бизнес",
        teacher: "Рустам Хакимов",
        price: 300,
        oldPrice: 450,
        duration: "3 месяца",
        level: "Средний",
        rating: 4.8,
        students: 600,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
        description: "Научись создавать бизнес и управлять проектами.",
        program: ["Бизнес-идея", "Бизнес-план", "Финансы", "Развитие бизнеса"]
    },
    {
        id: 6,
        title: "Графический дизайн",
        category: "Дизайн",
        teacher: "Мадина Саидова",
        price: 220,
        oldPrice: 320,
        duration: "2 месяца",
        level: "Начальный",
        rating: 4.9,
        students: 920,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600",
        description: "Создавай логотипы, баннеры и рекламные материалы.",
        program: ["Композиция", "Работа с цветом", "Логотипы", "Дизайн-проекты"]
    }
];

const categories = [
    { name: "Программирование", icon: "💻", description: "Создавай сайты и приложения", color: "#E8E4FF" },
    { name: "Дизайн", icon: "🎨", description: "Создавай красивые проекты", color: "#FFE9E9" },
    { name: "Маркетинг", icon: "📈", description: "Развивай бизнес в интернете", color: "#E0F6EE" },
    { name: "Бизнес", icon: "💼", description: "Создавай собственный бизнес", color: "#FFF0D9" }
];
