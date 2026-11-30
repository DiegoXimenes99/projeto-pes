const { createApp } = Vue;

createApp({
  data() {
    return {
      menuAberto: false,

      // Campanha de doações
      doacoes: 0,
      meta: 5000,
      agradecer: false,
      showAgradecimentoForm: false,
      dadosAgradecimento: { nome: '', telefone: '', email: '', mensagem: '' },

      // Toast de confirmação
      toast: {
        show: false,
        message: '',
        type: 'success',
        leaving: false
      },

      // Contadores animados da seção Sobre
      contadorAnimado: {
        familias: 0,
        voluntariosAtivos: 0,
        anos: 0
      },
      contadoresIniciados: false,

      // Necessidades prioritárias
      itens: [
        { id: 1, nome: 'Cestas básicas',         prioridade: 'alta',  ok: false },
        { id: 2, nome: 'Material escolar',       prioridade: 'alta',  ok: false },
        { id: 3, nome: 'Roupas infantis',         prioridade: 'média', ok: false },
        { id: 4, nome: 'Produtos de higiene',     prioridade: 'média', ok: false },
        { id: 5, nome: 'Cobertores e agasalhos',  prioridade: 'alta',  ok: false },
        { id: 6, nome: 'Brinquedos educativos',   prioridade: 'baixa', ok: false }
      ],

      // Formulário de voluntário
      voluntario: {
        nome: '',
        email: '',
        area: ''
      },
      voluntarios: [],

      // Gráfico de barras — Distribuição
      graficoBarra: [
        { label: 'Alimentação',       valor: 40, cor: 'bg-emerald-500' },
        { label: 'Educação',          valor: 25, cor: 'bg-sky-500' },
        { label: 'Vestuário',         valor: 20, cor: 'bg-amber-500' },
        { label: 'Higiene e Saúde',   valor: 15, cor: 'bg-rose-500' }
      ],

      // Gráfico mensal
      graficoMensal: [
        { label: 'Jan', valor: 120, cor: 'bg-emerald-400' },
        { label: 'Fev', valor: 85,  cor: 'bg-emerald-400' },
        { label: 'Mar', valor: 200, cor: 'bg-emerald-500' },
        { label: 'Abr', valor: 150, cor: 'bg-emerald-400' },
        { label: 'Mai', valor: 310, cor: 'bg-emerald-600' },
        { label: 'Jun', valor: 250, cor: 'bg-emerald-500' },
        { label: 'Jul', valor: 180, cor: 'bg-emerald-400' },
        { label: 'Ago', valor: 290, cor: 'bg-emerald-500' },
        { label: 'Set', valor: 340, cor: 'bg-emerald-600' },
        { label: 'Out', valor: 270, cor: 'bg-emerald-500' },
        { label: 'Nov', valor: 400, cor: 'bg-amber-500' },
        { label: 'Dez', valor: 380, cor: 'bg-emerald-600' }
      ],

      barrasVisiveis: false
    };
  },

  computed: {
    itensAtendidos() {
      return this.itens.filter(i => i.ok).length;
    },
    itensSelecionados() {
      return this.itens.filter(i => i.ok).map(i => i.nome).join(', ');
    },
    progressoPorcento() {
      return Math.min((this.doacoes / this.meta) * 100, 100);
    },
    // Donut chart calculations (circunferência = 2 * π * 40 ≈ 251.3)
    donutPercent() {
      if (this.itens.length === 0) return 0;
      return Math.round((this.itensAtendidos / this.itens.length) * 100);
    },
    donutAtendido() {
      return (this.itensAtendidos / this.itens.length) * 251.3;
    },
    donutPendente() {
      return ((this.itens.length - this.itensAtendidos) / this.itens.length) * 251.3;
    },
    maxMensal() {
      return Math.max(...this.graficoMensal.map(m => m.valor));
    }
  },

  methods: {
    formatarMoeda(valor) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(valor);
    },

    // Doação com toast de confirmação
    doar(valor) {
      this.doacoes += valor;
      this.showToast('✅ Doação de ' + this.formatarMoeda(valor) + ' registrada!', 'success');
    },

    // Toast notification
    showToast(message, type) {
      // Se já tem toast, esconde primeiro
      if (this.toast.show) {
        this.toast.leaving = true;
        setTimeout(() => {
          this.toast.show = false;
          this.toast.leaving = false;
          // Mostra o novo
          setTimeout(() => this._exibirToast(message, type), 50);
        }, 300);
      } else {
        this._exibirToast(message, type);
      }
    },

    _exibirToast(message, type) {
      this.toast.message = message;
      this.toast.type = type || 'success';
      this.toast.show = true;
      this.toast.leaving = false;

      // Auto-hide após 3 segundos
      setTimeout(() => {
        this.toast.leaving = true;
        setTimeout(() => {
          this.toast.show = false;
          this.toast.leaving = false;
        }, 300);
      }, 3000);
    },

    // Agradecimento com toast
    enviarAgradecimento() {
      if (this.doacoes <= 0 && this.itensAtendidos === 0) return;
      const dados = this.dadosAgradecimento;
      const assunto = encodeURIComponent('Agradecimento - Projeto Esperan\u00e7a Solid\u00e1ria');
      const contribuicao = this.doacoes > 0
        ? this.formatarMoeda(this.doacoes)
        : 'apoio com itens da lista';
      const mensagem = [
        'Nome: ' + dados.nome,
        'Telefone: ' + dados.telefone,
        'E-mail: ' + dados.email,
        'Contribui\u00e7\u00e3o: ' + contribuicao,
        'Itens selecionados: ' + (this.itensSelecionados || 'Nenhum'),
        '',
        'Mensagem: ' + (dados.mensagem || 'Agrade\u00e7o pelo trabalho do projeto.')
      ].join('\n');
      const destino = 'contato@pes.org.br';
      window.location.href = 'mailto:' + destino + '?subject=' + assunto + '&body=' + encodeURIComponent(mensagem);
      this.showAgradecimentoForm = false;
      this.showToast('Rascunho preparado. Revise e confirme o envio no seu aplicativo de e-mail.', 'info');
    },

    // Toggle item de necessidade com feedback
    toggleItem(item) {
      item.ok = !item.ok;
      if (item.ok) {
        this.showToast('✅ "' + item.nome + '" marcado como atendido!', 'success');
      }
    },

    // Cadastrar voluntário com feedback
    cadastrarVoluntario() {
      this.voluntarios.push({
        nome: this.voluntario.nome,
        email: this.voluntario.email,
        area: this.voluntario.area
      });
      const nomeVol = this.voluntario.nome;
      // Limpar formulário
      this.voluntario.nome = '';
      this.voluntario.email = '';
      this.voluntario.area = '';

      this.showToast('🎉 ' + nomeVol + ' cadastrado(a) com sucesso!', 'success');
    },

    // Animar contadores de 0 até o valor alvo
    animarContadores() {
      if (this.contadoresIniciados) return;
      this.contadoresIniciados = true;

      const alvos = { familias: 500, voluntariosAtivos: 120, anos: 3 };
      const duracao = 1500; // ms
      const fps = 60;
      const totalFrames = duracao / (1000 / fps);

      let frame = 0;
      const timer = setInterval(() => {
        frame++;
        const progresso = frame / totalFrames;
        // Easing (ease-out)
        const ease = 1 - Math.pow(1 - progresso, 3);

        this.contadorAnimado.familias = Math.round(alvos.familias * ease);
        this.contadorAnimado.voluntariosAtivos = Math.round(alvos.voluntariosAtivos * ease);
        this.contadorAnimado.anos = Math.round(alvos.anos * ease);

        if (frame >= totalFrames) {
          clearInterval(timer);
          this.contadorAnimado.familias = alvos.familias;
          this.contadorAnimado.voluntariosAtivos = alvos.voluntariosAtivos;
          this.contadorAnimado.anos = alvos.anos;
        }
      }, 1000 / fps);
    },

    // Scroll reveal — mostrar seções conforme scroll
    iniciarScrollReveal() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Se é a seção "sobre", animar contadores
            if (entry.target.id === 'sobre') {
              this.animarContadores();
            }
            // Se é a seção "impacto", animar barras do gráfico
            if (entry.target.id === 'impacto') {
              setTimeout(() => { this.barrasVisiveis = true; }, 200);
            }
          }
        });
      }, { threshold: 0.15 });

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
  },

  mounted() {
    this.iniciarScrollReveal();
  }
}).mount('#app');
