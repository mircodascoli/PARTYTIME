import { checkLoggedIn, syncUserWithMongo } from './utils.js';

window.addEventListener('DOMContentLoaded', DomContentLoaded);

async function DomContentLoaded() {
  await checkLoggedIn();

  const mongoUser = await syncUserWithMongo();

  if (mongoUser) {
    sessionStorage.setItem('user', JSON.stringify(mongoUser));

    window.dispatchEvent(new CustomEvent('user-ready', { detail: mongoUser }));
  }

  window.addEventListener('ingredient-selected', (e) => {
    openPreCart(e.detail);
  });
  window.addEventListener('item-selected', (e) => {
    openPopUp(e.detail);
  });
  window.addEventListener('AddedToCart', () => {
    openCartVerified();
  });
}

function openPopUp(data) {
  let popUp = document.createElement('recipe-customizer');
  popUp.cocktail = data;
  document.body.appendChild(popUp);
}

function openPreCart(data) {
  let preCart = document.createElement('pre-cart-popup');
  preCart.product = data;
  document.body.appendChild(preCart);
}

function openCartVerified() {
  let cartVerified = document.querySelector('cart-verified');

  if (!cartVerified) {
    cartVerified = document.createElement('cart-verified');
    document.body.appendChild(cartVerified);
  }

  cartVerified.show();
}
