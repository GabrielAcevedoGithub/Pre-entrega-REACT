export const Item = ({ name , price , description , children }) => {
    return <article className="product - item">
        <h2 className="product-title">{name}</h2>
        <p className="product-description">{description}</p>
        <p className="product-price">${price}</p>
        {children}                              


    </article>
}