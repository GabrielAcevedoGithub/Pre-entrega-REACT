import { useState , useEffect } from "react"
import { ItemList } from "../ItemList/ItemList";


export const ItemListContainer = () => {


    const [ products , setProducts ] = useState([])

    useEffect(() => {
        fetch('/data/products.json')
        .then ((res) => {
            if (!res.ok) {
                throw new Error('error al cargar los productos');
            }
            return res.json();
        } ) 
        .then ((data) => {
            setProducts(data)
        })
        .catch ((error) => {
            console.error('Error fetching products:', error);
        });
        
        
    }, [])

return <section>
    <h1>Binevenid</h1>
    <ItemList list={products} />
</section>

}