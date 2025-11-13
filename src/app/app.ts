import { Component, signal , OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signal , effect, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './product';
import { ProductList } from './product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = signal('ANGULAR-SIGNAL-EXAMPLE');

  allProducts: Product [] =[
     {id: 1, name: "Apple",price: 3.45},
    {id: 2, name: "Banana",price: 3.55},
    {id: 3, name: "Orange",price: 4.50}

  ]
  
///////////////////////////////////////////////////////////////

  
  products = signal([
    {id: 1, name: "Rice",price: 2.45},
    {id: 2, name: "Bread",price: 1.55},
    {id: 3, name: "Milk",price: 3.50}
  ])

  filterName = signal('');
  filteredProducts = computed(() => {

    return this.products().filter(
      product => product.name
      .toLowerCase()
      .includes(this.filterName().toLowerCase()))
  });

  changeFilter(event : Event){
    let newFilterName = (event.target as HTMLInputElement).value;
    this.filterName.set(newFilterName);
  }
  
  ////////////////////////////////////////////////////////////
  price = 19;

  quantity = signal(10);

  totalPrice = computed(() => this.price * this.quantity());

  changeQuantity(event : Event){
    this.quantity.set((event.target as HTMLInputElement).valueAsNumber);
  }
  
  /////////////////////////////////////////////////////////////

  theme = signal('light');

  label = this.theme();

  constructor() {
     effect(() => {
        
      this.label = this.theme();

     });
    
  }

  ngOnInit(){
    
    //this.theme.set(this.theme() === 'light'? 'dark' : 'light');
    //this.theme.update(currentValue => currentValue  === 'light' ? 'dark' : 'light')
    //document.body.className = this.theme();


  }


  toggleDarkMode(){
     this.theme.update(currentValue => currentValue  === 'light' ? 'dark' : 'light')
  }
}
