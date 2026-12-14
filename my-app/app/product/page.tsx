import Link from 'next/link'
import React from 'react'

const Products = () => {
  return (
    <div className='flex gap-[10px]'>
      <Link href={"/product/1234"}>iphone 15</Link>
      <Link href={"/product/4321"}>iphone 16</Link>
    </div>
  )
}

export default Products