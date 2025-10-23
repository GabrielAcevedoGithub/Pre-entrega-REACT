import {ItemDetail} from "../ItemDetail/ItemDetail"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

export const ItemDetailContainer = () => {
    const [detail, setDetail] = useState({})
    const { id } = useParams()

    useEffect(() => {
        fetch('/data/products.json')
            .then((res) => {
                if (!res.ok) {
                    throw new Error('error al cargar los productos');
                }
                return res.json();
            })
            .then((data) => {
                // Ajusta la comparación según el tipo de id en products.json
                const found = data.find(prod => prod.id === id || prod.id === Number(id))
                if (found) {
                    setDetail(found)
                } else {
                    throw new Error('Producto no encontrado')
                }
            })
            .catch((error) => {
                console.error('Error fetching products:', error);
            });
    }, [id]);
    return <main>
        {Object.keys(detail).length ? (<ItemDetail detail={detail} />) : (<p>Cargando detalle...</p>)}
    </main>

}