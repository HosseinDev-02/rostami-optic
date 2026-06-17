export const renderCheckoutItems = (container, items) => {
    container.innerHTML = "";
    items.forEach(item => {
        container.insertAdjacentHTML('beforeend', `
        <div class="checkout-item">
                            <!-- basket item image -->
                            <img
                                src="${item.image}"
                                alt="${item.title}"
                                class="checkout-item__image"
                            />
                            <!-- basket item title -->
                             <h6 class="checkout-item__title line-clamp-1">
                               ${item.title}
                             </h6>
                             <!-- basket item price -->
                              <div class="checkout-item__price">
                                ${(item.price - item.price * (item.offer / 100)).toLocaleString()}
                                <span>تومان</span>
                              </div>
                              <!-- basket item count -->
                               <span class="checkout-item__count">x1</span>
                        </div>    
        `)
    })
}