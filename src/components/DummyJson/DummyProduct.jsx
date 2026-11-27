
const DummyProduct = ({product}) => {
   
  return (
    <div className="container-fluid d-flex wrap ">
        <div className="card d-flex row m-2 p-2">
        <h1>{product.title}</h1>
        <img src={product.thumbnail} alt="" height="200" width={200}/>
    </div>
    </div>
  )
}

export default DummyProduct
