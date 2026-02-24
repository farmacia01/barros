import { Check, X, Target, Package, BookOpen, Gift, MessageCircle, Sparkles, Clock, DollarSign } from "lucide-react";
import bannerImg from "@/assets/banner-curso.png";
import cauaImg from "@/assets/caua-barros.png";
import modulo1 from "@/assets/modulo1.png";
import modulo2 from "@/assets/modulo2.png";
import modulo3 from "@/assets/modulo3.png";
import modulo4 from "@/assets/modulo4.png";
import modulo5 from "@/assets/modulo5.png";
import prova1 from "@/assets/prova1.jpg";
import prova2 from "@/assets/prova2.png";
import prova3 from "@/assets/prova3.png";
import prova4 from "@/assets/prova4.jpg";
import prova5 from "@/assets/prova5.jpg";
import prova6 from "@/assets/prova6.jpg";
import prova7 from "@/assets/prova7.png";
import prova8 from "@/assets/prova8.jpg";
import prova9 from "@/assets/prova9.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="relative">
          <img
            src={bannerImg}
            alt="Treinamento Conteúdo Vendedor - Cauã Barros"
            className="w-full h-auto"
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="hidden md:block absolute bottom-8 left-0 right-0 text-center px-4">
            <a
              href="https://pay.kiwify.com.br/ocC5Jtq"
              className="inline-block mt-6 px-8 py-4 bg-gradient-cta text-primary-foreground font-display font-bold text-lg rounded-lg shadow-glow animate-pulse-glow transition-transform hover:scale-105"
            >
              Quero Começar Agora
            </a>
          </div>
        </div>
        <div className="md:hidden text-center px-4 py-6 bg-background">
          <a
            href="https://pay.kiwify.com.br/ocC5Jtq"
            className="inline-block w-full px-8 py-4 bg-gradient-cta text-primary-foreground font-display font-bold text-lg rounded-lg shadow-glow animate-pulse-glow transition-transform hover:scale-105"
          >
            Quero Começar Agora
          </a>
        </div>
      </section>

      {/* Para quem é */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
            🎯 Esse treinamento é <span className="text-gradient">pra você?</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <h3 className="text-xl font-display font-bold text-accent mb-6 flex items-center gap-2">
                <Target className="w-6 h-6" />
                Pra quem É
              </h3>
              <ul className="space-y-4">
                {[
                  "Quem quer viralizar",
                  "Quem quer ter ideias de conteúdos infinitas",
                  "Pra quem quer vender no Instagram",
                  "Pra quem quer se posicionar",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-xl font-display font-bold text-destructive mb-6 flex items-center gap-2">
                <X className="w-6 h-6" />
                Pra quem NÃO é
              </h3>
              <p className="text-foreground/80 flex items-start gap-3">
                <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                Pra quem quer continuar na mesma pelo resto da vida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quem sou eu */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
            👤 Quem é <span className="text-gradient">Cauã Barros?</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img
              src={cauaImg}
              alt="Cauã Barros - Estrategista de vendas"
              className="rounded-xl w-full max-w-sm mx-auto"
            />
            <div className="space-y-4">
              <p className="text-foreground/90 leading-relaxed">
                Sou empresário, estrategista de vendas e fundador da <span className="text-accent font-bold">Barros Agency</span>.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Trabalho com posicionamento, geração de demanda e conversão através do Instagram. Meu foco sempre foi transformar conteúdo em dinheiro.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Construí minha autoridade aplicando estratégias no meu próprio negócio, validando em clientes e estruturando métodos que geram vendas no orgânico.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Já ajudei negócios a estruturarem perfil, organizarem funil, criarem conteúdo estratégico e venderem pelo direct com previsibilidade.
              </p>
              <div className="glass-card p-6 mt-4">
                <p className="text-foreground/90 font-display font-bold mb-3">Meus três pilares:</p>
                <ul className="space-y-2">
                  {["Posicionamento forte", "Conteúdo estratégico", "Conversão estruturada"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Check className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-muted-foreground italic text-sm mt-4">
                Esse treinamento é um compilado prático do que eu uso para gerar resultado de verdade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Provas Sociais */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            🔥 Resultados <span className="text-gradient">reais</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Veja o que nossos alunos e clientes estão conquistando.
          </p>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {[
              { img: prova1, caption: "Higor saiu de 650 pra 14 mil seguidores" },
              { img: prova5, caption: "Cliente batendo 10 mil views em menos de 24h" },
              { img: prova7, caption: "926 mil visualizações orgânicas em 30 dias" },
              { img: prova2, caption: "Moisés batendo recorde de faturamento" },
              { img: prova3, caption: "Ednelton fechando clientes e melhorando comunicação" },
              { img: prova9, caption: "1 milhão de views em um único vídeo" },
              { img: prova4, caption: "Pix de R$ 1.797 recebido de cliente" },
              { img: prova8, caption: "Estratégia gerando vendas reais" },
              { img: prova6, caption: "Aluno pagaria fácil 200/300 reais pelo conteúdo" },
            ].map((item, i) => (
              <div key={i} className="glass-card overflow-hidden break-inside-avoid">
                <img
                  src={item.img}
                  alt={item.caption}
                  className="w-full h-auto max-h-[400px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <p className="p-3 text-sm text-muted-foreground text-center">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O que você recebe */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            📦 O que você <span className="text-gradient">recebe</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-xl mx-auto">
            Acesso imediato após a compra.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, title: "Método completo", desc: "Conteúdo estratégico do zero ao avançado para você vender todos os dias." },
              { icon: BookOpen, title: "Estruturação de perfil vendedor", desc: "Transforme seu Instagram numa vitrine que converte visitantes em clientes." },
              { icon: DollarSign, title: "Vendas orgânicas", desc: "Estratégias para faturar sem gastar um centavo com anúncio." },
              { icon: Package, title: "Captação e edição", desc: "Técnicas de gravação e edição para criar vídeos que viralizam." },
              { icon: MessageCircle, title: "Social selling que converte", desc: "Follow up estruturado para transformar conversa em venda." },
              { icon: Clock, title: "Suporte 24h", desc: "Tire suas dúvidas a qualquer momento. Estamos sempre disponíveis." },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 hover:border-accent/50 transition-colors group">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            📚 Os <span className="text-gradient">módulos</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-xl mx-auto">
            Um passo a passo completo para dominar conteúdo que vende.
          </p>

          <div className="space-y-12">
            {/* Módulo 1 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img src={modulo1} alt="Módulo 1 - Instagram de alta conversão" className="rounded-xl w-full max-w-sm mx-auto" />
              <div>
                <h3 className="text-2xl font-display font-bold mb-2">Módulo 1: <span className="text-gradient">Estruturação de Perfil</span></h3>
                <p className="text-muted-foreground mb-4">Como estruturar seu Instagram para receber seguidores compradores.</p>
                <ul className="space-y-2">
                  {["Otimização do Instagram", "Bio estratégica", "Destaques que vendem", "Posicionamento claro"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Check className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Módulo 2 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl font-display font-bold mb-2">Módulo 2: <span className="text-gradient">Produção de Conteúdo</span></h3>
                <p className="text-muted-foreground mb-4">Minhas técnicas práticas:</p>
                <ul className="space-y-2">
                  {["Conteúdo topo de funil", "Conteúdo fundo de funil", "Stories estratégicos", "Ideias infinitas"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Check className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <img src={modulo2} alt="Módulo 2 - Produção de conteúdo" className="rounded-xl w-full max-w-sm mx-auto order-1 md:order-2" />
            </div>

            {/* Módulo 3 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img src={modulo3} alt="Módulo 3 - Captação e edição viral" className="rounded-xl w-full max-w-sm mx-auto" />
              <div>
                <h3 className="text-2xl font-display font-bold mb-2">Módulo 3: <span className="text-gradient">Captação e Edição</span></h3>
                <p className="text-muted-foreground mb-4">Aprenda a criar vídeos virais:</p>
                <ul className="space-y-2">
                  {["Como se gravar", "Como se comportar na câmera", "Como estruturar vídeos", "Como editar vídeos virais"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Check className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Módulo 4 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl font-display font-bold mb-2">Módulo 4: <span className="text-gradient">Vendas Orgânicas</span></h3>
                <p className="text-muted-foreground mb-4">Estratégias que convertem:</p>
                <ul className="space-y-2">
                  {["Social selling", "Follow up para pico de faturamento", "Estratégia de vendas frias", "Conversão pelo direct"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Check className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <img src={modulo4} alt="Módulo 4 - Estratégia de vendas orgânica" className="rounded-xl w-full max-w-sm mx-auto order-1 md:order-2" />
            </div>

            {/* Módulo 5 - Bônus */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img src={modulo5} alt="Módulo 5 - Acesso aos materiais bônus" className="rounded-xl w-full max-w-sm mx-auto" />
              <div>
                <h3 className="text-2xl font-display font-bold mb-2">🎁 <span className="text-gradient">Bônus Inclusos</span></h3>
                <ul className="space-y-2">
                  {[
                    "Agente de IA quebrador de objeções Jordan Belford",
                    "Calendário de follow up",
                    "Script e estratégia de social selling",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground/80">
                      <Gift className="w-4 h-4 text-accent shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frase da avó */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-2xl md:text-3xl font-display font-bold italic text-foreground/90">
            "Quem não produzir conteúdo em 2026 vai ficar pra trás"
          </p>
          <p className="text-muted-foreground mt-4">— Como dizia minha avó 👵</p>
        </div>
      </section>

      {/* Preço */}
      <section id="preco" className="py-20 px-4">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            💸 <span className="text-gradient">Oferta</span>
          </h2>
          <p className="text-muted-foreground mb-2">
            Escuta o conselho da veia e compra logo 🫡
          </p>
          <div className="glass-card p-10 border-accent/30 mt-8">
            <p className="text-muted-foreground line-through text-lg mb-1">De R$ 197,00</p>
            <p className="text-5xl font-display font-bold text-gradient mb-2">R$ 47,90</p>
            <p className="text-muted-foreground text-sm mb-8">Acesso imediato após a compra</p>
            <a
              href="https://pay.kiwify.com.br/ocC5Jtq"
              className="inline-block w-full px-8 py-4 bg-gradient-cta text-primary-foreground font-display font-bold text-lg rounded-lg shadow-glow animate-pulse-glow transition-transform hover:scale-105"
            >
              Garantir Minha Vaga
            </a>
            <p className="text-muted-foreground text-xs mt-4">
              🔒 Pagamento seguro · Acesso imediato
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border text-center">
        <p className="text-muted-foreground text-sm">
          © 2025 Cauã Barros · @barroslifestyle · Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
};

export default Index;
