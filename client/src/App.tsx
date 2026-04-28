import VideoHero from './components/Hero/VideoHero';
import PriceCalculator from './components/Calculator/PriceCalculator';
import MasonryGallery from './components/Gallery/MasonryGallery';
import PackageCards from './components/Packages/PackageCards';
import TeamCards from './components/Team/TeamCards';
import CorporateClients from './components/Clients/CorporateClients';
import FAQAccordion from './components/FAQ/FAQAccordion';
import FinalCTA from './components/CTA/FinalCTA';

function App() {
  return (
    <div className="min-h-screen bg-chocolate">
      <VideoHero />
      <PriceCalculator />
      <MasonryGallery />
      <PackageCards />
      <TeamCards />
      <CorporateClients />
      <FAQAccordion />
      <FinalCTA />
      
      {/* Footer */}
      <footer className="bg-chocolate border-t border-gold/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-cormorant italic text-gold mb-4">
                Гранд Банкет
              </h3>
              <p className="text-champagne/70 mb-4">
                Выездное ресторанное обслуживание в Санкт-Петербурге
              </p>
              <p className="text-gold/60 text-sm italic">
                «Каждый праздник — шедевр»
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-playfair text-champagne mb-4">
                Контакты
              </h4>
              <div className="space-y-2 text-champagne/70">
                <p>📞 +7 (812) 944-27-81</p>
                <p>📧 sokolova@grand-banket.ru</p>
                <p>📍 Санкт-Петербург</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-playfair text-champagne mb-4">
                Услуги
              </h4>
              <ul className="space-y-2 text-champagne/70 text-sm">
                <li>• Свадебные банкеты</li>
                <li>• Корпоративные мероприятия</li>
                <li>• Юбилеи и дни рождения</li>
                <li>• Фуршеты</li>
                <li>• Конференции</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gold/20 pt-8 text-center">
            <p className="text-champagne/50 text-sm">
              © {new Date().getFullYear()} Гранд Банкет. Все права защищены.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;