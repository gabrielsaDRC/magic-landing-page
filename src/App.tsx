import React from 'react';
import { Sword, Trophy, Users, Zap, ExternalLink, Crown, Shield, Sparkles } from 'lucide-react';

function App() {
  const handleInscricao = () => {
    // Substitua esta URL pela URL real do seu Google Forms
    window.open('https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform', '_blank');
  };

  return (
    <div className="min-h-screen text-white relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: 'url(/wallpaper.jpg)' }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-800/30 to-blue-800/30"></div>
        <div className="relative container mx-auto px-4 py-8 sm:py-12 lg:py-16">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4 sm:mb-6">
              <Crown className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-amber-500 mr-2 sm:mr-4" />
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">
                CCG Qualifiers
              </h1>
              <Crown className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-amber-500 ml-2 sm:ml-4" />
            </div>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-base sm:text-lg lg:text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed px-2">
              Torneios classificatórios executados por lojas WPN de todo o Brasil, 
              que qualificam jogadores para vagas da <span className="text-amber-400 font-semibold">CCG Showdown</span>
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:py-12 lg:py-16">
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-amber-600 blur-lg opacity-30 scale-110"></div>
            <button
              onClick={handleInscricao}
              className="relative bg-gradient-to-r from-purple-700 to-amber-700 hover:from-purple-600 hover:to-amber-600 text-white text-lg sm:text-xl lg:text-2xl font-bold py-4 px-6 sm:py-5 sm:px-8 lg:py-6 lg:px-12 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-amber-500/50 hover:border-amber-400"
            >
              <Sparkles className="inline-block w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 sm:mr-3" />
              INSCREVA-SE AGORA
              <ExternalLink className="inline-block w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </button>
          </div>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-purple-300 px-4">
            Clique no botão acima para acessar o formulário de inscrição
          </p>
        </section>

        {/* Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative bg-gray-800/70 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="text-center">
                <Users className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-purple-400 mx-auto mb-4 sm:mb-6" />
                <h3 className="text-xl sm:text-2xl font-bold text-purple-300 mb-3 sm:mb-4">Quem Pode Jogar?</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Qualquer pessoa poderá participar dos torneios de qualificação, 
                  contanto que possua uma <span className="text-amber-400 font-semibold">Wizards Account</span>.
                </p>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-orange-600/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative bg-gray-800/70 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-6 sm:p-8 hover:border-amber-400/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="text-center">
                <Trophy className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-amber-400 mx-auto mb-4 sm:mb-6" />
                <h3 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3 sm:mb-4">Como se Qualificar?</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  O <span className="text-amber-400 font-semibold">vencedor</span> de cada etapa realizada em lojas WPN 
                  estará qualificado para o torneio CCG Showdown correspondente.
                </p>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-teal-600/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative bg-gray-800/70 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 sm:p-8 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="text-center">
                <Shield className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-blue-400 mx-auto mb-4 sm:mb-6" />
                <h3 className="text-xl sm:text-2xl font-bold text-blue-300 mb-3 sm:mb-4">Lojas WPN</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Torneios realizados por <span className="text-blue-400 font-semibold">lojas WPN</span> credenciadas 
                  em todo o Brasil, garantindo qualidade e oficialidade.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12 px-4">
            <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
              Por que Participar?
            </span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-purple-300 mb-2">Competição Oficial</h3>
                  <p className="text-sm sm:text-base text-gray-300">Participe de torneios oficiais reconhecidos pela Wizards of the Coast.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center">
                  <Crown className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-amber-300 mb-2">Classificação Elite</h3>
                  <p className="text-sm sm:text-base text-gray-300">Qualifique-se para o prestigioso torneio CCG Showdown.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-blue-300 mb-2">Comunidade Nacional</h3>
                  <p className="text-sm sm:text-base text-gray-300">Conecte-se com jogadores de Magic de todo o Brasil.</p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-amber-600/30 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gray-800/70 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-6 sm:p-8">
                <div className="text-center">
                  <Sword className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 text-amber-500 mx-auto mb-4 sm:mb-6" />
                  <h3 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-3 sm:mb-4">Prove Sua Mestria</h3>
                  <p className="text-gray-300 text-base sm:text-lg">
                    Demonstre suas habilidades estratégicas e conquiste seu lugar entre os melhores 
                    jogadores de Magic the Gathering do país.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-gradient-to-r from-purple-800/40 to-amber-800/40 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 border border-purple-500/30">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text text-transparent">
              Pronto para a Batalha?
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-purple-200 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Não perca a oportunidade de participar dos torneios mais prestigiosos de Magic the Gathering no Brasil. 
            Sua jornada rumo ao CCG Showdown começa aqui!
          </p>
          <button
            onClick={handleInscricao}
            className="bg-gradient-to-r from-amber-600 to-purple-600 hover:from-amber-500 hover:to-purple-500 text-white text-lg sm:text-xl font-bold py-3 px-6 sm:py-4 sm:px-8 lg:px-10 rounded-xl shadow-xl transform hover:scale-105 transition-all duration-300 border border-amber-500/50 hover:border-amber-400"
          >
            <Trophy className="inline-block w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            FAZER INSCRIÇÃO
            <ExternalLink className="inline-block w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500/30 bg-black/70 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 sm:py-8 text-center">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400 mr-2" />
            <span className="text-base sm:text-lg font-bold text-purple-300">CCG Qualifiers</span>
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400 ml-2" />
          </div>
          <p className="text-sm sm:text-base text-gray-400 px-4">
            Magic: The Gathering é uma marca registrada da Wizards of the Coast LLC.
          </p>
          <p className="text-gray-500 text-xs sm:text-sm mt-2 px-4">
            © 2025 CCG Qualifiers - Torneios Oficiais de Magic the Gathering
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}

export default App;