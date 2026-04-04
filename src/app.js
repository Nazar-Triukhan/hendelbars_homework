
import { template } from 'handlebars'
import {products} from './data'
import log from './products-tamplate.hbs'



const listRef = document.querySelector('.list')
listRef.innerHTML = log({products})
