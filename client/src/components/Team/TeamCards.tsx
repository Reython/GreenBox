import { motion } from 'framer-motion';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  photo: string;
  backContent: {
    specialization: string;
    achievements: string[];
    favoriteDish: string;
  };
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Антон Веселов',
    role: 'Шеф-повар',
    experience: '18 лет опыта',
    photo: '/team/chef.jpg',
    backContent: {
      specialization: 'Европейская и авторская кухня',
      achievements: [
        'Работал в Ginza Project',
        'Участник Michelin Guide',
        'Гастрономические фестивали',
      ],
      favoriteDish: 'Устрицы с шампанским',
    },
  },
  {
    id: '2',
    name: 'Мария Петрова',
    role: 'Арт-директор по декору',
    experience: '12 лет опыта',
    photo: '/team/decor.jpg',
    backContent: {
      specialization: 'Свадебный и корпоративный декор',
      achievements: [
        '500+ оформленных мероприятий',
        'Публикации в Vogue',
        'Сотрудничество с топ-локациями',
      ],
      favoriteDish: 'Мини-десерты в виде цветов',
    },
  },
  {
    id: '3',
    name: 'Дмитрий Козлов',
    role: 'Су-шеф',
    experience: '10 лет опыта',
    photo: '/team/sous-chef-1.jpg',
    backContent: {
      specialization: 'Мясные блюда и гриль',
      achievements: [
        'Чемпион России по барбекю',
        'Работал в ресторанах высокой кухни',
        'Автор уникальных маринадов',
      ],
      favoriteDish: 'Стейк рибай на гриле',
    },
  },
  {
    id: '4',
    name: 'Елена Смирнова',
    role: 'Су-шеф',
    experience: '8 лет опыта',
    photo: '/team/sous-chef-2.jpg',
    backContent: {
      specialization: 'Десерты и выпечка',
      achievements: [
        'Обучалась в Le Cordon Bleu',
        'Создала свадебный торт для 1000 гостей',
        'Автор кондитерской книги',
      ],
      favoriteDish: 'Тирамису с авторским кремом',
    },
  },
];

const TeamCards = () => {
  return (
    <section id="team" className="py-20 bg-brown">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-cormorant italic text-champagne mb-4">
            Наша команда
          </h2>
          <p className="text-xl text-gold font-playfair">
            Профессионалы, которые создают магию
          </p>
        </motion.div>

        {/* Team Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group perspective-800"
              style={{ perspective: '800px' }}
            >
              <div className="relative w-full h-[400px] cursor-pointer">
                {/* Front Face */}
                <motion.div
                  className="absolute inset-0 bg-chocolate rounded-xl overflow-hidden border border-gold/30"
                  style={{
                    backfaceVisibility: 'hidden',
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={{
                    rotateY: 180,
                    transition: { duration: 0.6 },
                  }}
                >
                  {/* Photo Placeholder */}
                  <div className="h-3/4 bg-gradient-to-br from-brown to-chocolate flex items-center justify-center">
                    <div className="text-6xl">👨‍🍳</div>
                  </div>
                  
                  {/* Info */}
                  <div className="h-1/4 p-4 bg-brown">
                    <h3 className="text-xl font-cormorant italic text-gold mb-1">
                      {member.name}
                    </h3>
                    <p className="text-champagne/70 text-sm">{member.role}</p>
                    <p className="text-gold/60 text-xs mt-1">{member.experience}</p>
                  </div>
                </motion.div>

                {/* Back Face */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gold/20 to-brown rounded-xl p-6 border border-gold flex flex-col justify-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <h4 className="text-lg font-cormorant italic text-gold mb-3">
                    {member.name}
                  </h4>
                  
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-gold/70 mb-1">Специализация:</p>
                      <p className="text-champagne">{member.backContent.specialization}</p>
                    </div>
                    
                    <div>
                      <p className="text-gold/70 mb-1">Достижения:</p>
                      <ul className="text-champagne/80 space-y-1">
                        {member.backContent.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-gold mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="pt-2 border-t border-gold/30">
                      <p className="text-gold/70 mb-1">Любимое блюдо:</p>
                      <p className="text-champagne italic">"{member.backContent.favoriteDish}"</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamCards;