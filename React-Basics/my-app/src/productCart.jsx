function ProductCart({name, age, image, stockstatus}) {
    return (
        <>
            <div className="product-cart"></div>
            <div className="hi"> This is from product card component</div>
            <center>
            <h1>Name:{name}</h1> 
            <h1>Age:{age}</h1>
            <img src={image} alt="product image"/>
            <h1>{stockstatus ? "In Stock" : "Out of Stock"}</h1>
            <hr>
            </hr>
        
            </center>
        </>


    )
}
export default ProductCart