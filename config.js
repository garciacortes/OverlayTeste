/*
  Configuração de overlays.
  OVERLAY_DATA mantém os perfis e PRESENTES expõe os cards do perfil ativo
  para o renderizador existente do overlay.
*/
const OVERLAY_DATA = {
  "version": 1,
  "activeOverlayId": "overlay-principal",
  "groups": [
    {
      "id": "group-hardcore",
      "name": "Hardcore"
    }
  ],
  "overlays": [
    {
      "id": "overlay-principal",
      "name": "Overlay principal",
      "groupId": "group-hardcore",
      "cards": [
        {
          "id": "card-001",
          "presente": "assets/presentes/Seguir.webp",
          "acao": "assets/acoes/Seguir.webp",
          "nome": "Seguidor Novo"
        },
        {
          "id": "card-002",
          "presente": "assets/presentes/Likes.webp",
          "acao": "assets/acoes/Likes.webp",
          "nome": "Zombie Likes"
        },
        {
          "id": "card-003",
          "presente": "assets/presentes/Rosa.webp",
          "acao": "assets/acoes/Rosa_acao.png",
          "nome": "Zumbi Armadura"
        },
        {
          "id": "card-004",
          "presente": "assets/presentes/Incrivel.webp",
          "acao": "assets/acoes/Incrivel.png",
          "nome": "God Apple"
        },
        {
          "id": "card-005",
          "presente": "assets/presentes/Popular.webp",
          "acao": "assets/acoes/Popular.png",
          "nome": "Golem"
        },
        {
          "id": "card-006",
          "presente": "assets/presentes/Fogos_de_artificio_efeito_aranha.webp",
          "acao": "assets/acoes/Fogos_de_artificio_efeito_aranha.webp",
          "nome": "Aranha"
        },
        {
          "id": "card-007",
          "presente": "assets/presentes/Maos_fazendo_coracao.webp",
          "acao": "assets/acoes/Maos_fazendo_coracao.webp",
          "nome": "Zumbie Totem"
        },
        {
          "id": "card-008",
          "presente": "assets/presentes/Colar_da_amizade.webp",
          "acao": "assets/acoes/Colar_da_amizade.png",
          "nome": "Zombie Boss"
        },
        {
          "id": "card-009",
          "presente": "assets/presentes/Mini_dino.webp",
          "acao": "assets/acoes/Mini_dino.webp",
          "nome": "Totem"
        },
        {
          "id": "card-010",
          "presente": "assets/presentes/Rosa_10.webp",
          "acao": "assets/acoes/Rosa_10.webp",
          "nome": "Rino"
        },
        {
          "id": "card-011",
          "presente": "assets/presentes/Muito_bem_.webp",
          "acao": "assets/acoes/Muito_bem_.webp",
          "nome": "Piglin"
        },
        {
          "id": "card-012",
          "presente": "assets/presentes/Perfume.webp",
          "acao": "assets/acoes/Perfume.webp",
          "nome": "Lobisomen"
        },
        {
          "id": "card-013",
          "presente": "assets/presentes/Capybara.webp",
          "acao": "assets/acoes/Capybara.png",
          "nome": "Tnt"
        },
        {
          "id": "card-014",
          "presente": "assets/presentes/Rosquinha.webp",
          "acao": "assets/acoes/Rosquinha.webp",
          "nome": "Esqueleto Mago"
        },
        {
          "id": "card-015",
          "presente": "assets/presentes/Chapeu_e_Bigode.webp",
          "acao": "assets/acoes/Chapeu_e_Bigode.png",
          "nome": "Papai Noel"
        },
        {
          "id": "card-016",
          "presente": "assets/presentes/Bone.webp",
          "acao": "assets/acoes/Bone.png",
          "nome": "Terror"
        },
        {
          "id": "card-017",
          "presente": "assets/presentes/Marca_do_Amor.webp",
          "acao": "assets/acoes/Marca_do_Amor.webp",
          "nome": "Bedrock Golem"
        },
        {
          "id": "card-018",
          "presente": "assets/presentes/Grou_de_papel.webp",
          "acao": "assets/acoes/Grou_de_papel.webp",
          "nome": "Armadura"
        },
        {
          "id": "card-019",
          "presente": "assets/presentes/oculos_escuros.webp",
          "acao": "assets/acoes/oculos_escuros.webp",
          "nome": "Invasão"
        },
        {
          "id": "card-020",
          "presente": "assets/presentes/Cogumelo_Cantor.webp",
          "acao": "assets/acoes/Cogumelo_Cantor.png",
          "nome": "Warden"
        },
        {
          "id": "card-021",
          "presente": "assets/presentes/Controle_de_videogame.webp",
          "acao": "assets/acoes/Controle_de_videogame.png",
          "nome": "Spawner"
        },
        {
          "id": "card-022",
          "presente": "assets/presentes/Super_GG.webp",
          "acao": "assets/acoes/Super_GG.webp",
          "nome": "Reviver"
        },
        {
          "id": "card-023",
          "presente": "assets/presentes/Maos_em_coracao.webp",
          "acao": "assets/acoes/Maos_em_coracao.webp",
          "nome": "Warlok"
        },
        {
          "id": "card-024",
          "presente": "assets/presentes/Confete.webp",
          "acao": "assets/acoes/Confete.png",
          "nome": "Wither"
        },
        {
          "id": "card-025",
          "presente": "assets/presentes/Urso_Misha.webp",
          "acao": "assets/acoes/Urso_Misha.webp",
          "nome": "Mesa de Encantamento"
        },
        {
          "id": "card-026",
          "presente": "assets/presentes/oculos_do_Amor.webp",
          "acao": "assets/acoes/oculos_do_Amor.webp",
          "nome": "ProjectEX"
        },
        {
          "id": "card-027",
          "presente": "assets/presentes/Coracoes.webp",
          "acao": "assets/acoes/Coracoes.png",
          "nome": "Armadura Top"
        },
        {
          "id": "card-028",
          "presente": "assets/presentes/Corgi.webp",
          "acao": "assets/acoes/Corgi.png",
          "nome": "Healme"
        },
        {
          "id": "card-029",
          "presente": "assets/presentes/Luvas_de_boxe.webp",
          "acao": "assets/acoes/Luvas_de_boxe.webp",
          "nome": "Eye Guardian"
        },
        {
          "id": "card-030",
          "presente": "assets/presentes/DJ_oculos.webp",
          "acao": "assets/acoes/DJ_oculos.png",
          "nome": "Avaritia"
        },
        {
          "id": "card-031",
          "presente": "assets/presentes/Pistola_de_dinheiro.webp",
          "acao": "assets/acoes/Pistola_de_dinheiro.webp",
          "nome": "Herobrine"
        },
        {
          "id": "card-032",
          "presente": "assets/presentes/Cisne.webp",
          "acao": "assets/acoes/Cisne.png",
          "nome": "Imortal"
        },
        {
          "id": "card-033",
          "presente": "assets/presentes/Fogos_de_artificio.webp",
          "acao": "assets/acoes/Fogos_de_artificio.webp",
          "nome": "Limpar Inventario"
        },
        {
          "id": "card-034",
          "presente": "assets/presentes/Galaxia.webp",
          "acao": "assets/acoes/Galaxia.webp",
          "nome": "Wither Storm"
        },
        {
          "id": "card-035",
          "presente": "assets/presentes/Chuva_de_meteoros.webp",
          "acao": "assets/acoes/Chuva_de_meteoros.png",
          "nome": "Crash"
        },
        {
          "id": "card-036",
          "presente": "assets/presentes/Leon_o_gatinho.webp",
          "acao": "assets/acoes/Leon_o_gatinho.webp",
          "nome": "Super TNT"
        }
      ]
    }
  ]
};

const PRESENTES = (() => {
  const activeOverlay = OVERLAY_DATA.overlays.find((overlay) => overlay.id === OVERLAY_DATA.activeOverlayId);
  return activeOverlay ? activeOverlay.cards.map(({ presente, acao, nome }) => ({ presente, acao, nome })) : [];
})();
