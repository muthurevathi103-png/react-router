import React from 'react'

function Home() {
   
  return (
    
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
      <p className="mb-6 text-gray-600">This is the home page</p>

      <img
        src="https://i.pinimg.com/1200x/fe/f7/b3/fef7b3cbaeb59afc974ab04dd20741e6.jpg"
        alt="home"
        className="w-100 h-100 mx-auto w-[500px] rounded-lg shadow-lg"
      />
    </div>
  )
}

export default Home