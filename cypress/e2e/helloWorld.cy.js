import { injectAxe } from "cypress-axe";

describe('Aprendendo cypress básico', () => {
  it('1 elemento img tem atributo alt', () => {
    cy.visit('https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm');
    cy.get('img[src="/w3images/hamburger.jpg"]').should('have.attr', 'alt');
  })

  it('Verificação se todas as imgs tem alt', () =>{
    cy.visit('https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm');
    cy.get('img').then(image => {
      expect(image).have.attr('alt')
    })
  })

  it('Contem H1', () => {
    cy.visit('https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm');
    cy.get('h1').should('be.visible');
  })

  it.only('Validação total da acessibilidade', () => {
    cy.visit('https://www.w3schools.com/w3css/tryw3css_templates_gourmet_catering.htm');
    injectAxe();
    cy.checkA11y();
  })
})