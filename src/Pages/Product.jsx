import React, { useContext } from 'react'
import {ShopContext} from '../Context/ShopContext.jsx'
import { useParams } from 'react-router-dom'
import Breadcrum from '../Components/Breadcrums/Breadcrum.jsx'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay.jsx'
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox.jsx'
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts.jsx'
const Product = () => {
  //first use product id in our product page.
  const {all_product} = useContext(ShopContext)
//useParams() to get the ProductId
  const {productId} = useParams();
  //using this product Id we will find the product in all products data and we will assign that in one variables.
  //If this condition is true then this product is displayed.
  const product = all_product.find((e)=> e.id === Number(productId))
  return (
    <div className=''>
      <Breadcrum product={product}/>
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
