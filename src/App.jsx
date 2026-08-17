


// import Header from './components/Header'
// import Footer from './components/Footer'




import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import NotFound from "./pages/NotFound";
import { Route, Routes } from "react-router";

const App = () => {



  // return (
  //   <div className='flex flex-col min-h-screen'>
  //     <Header />
  //     <main className='container mx-auto my-4'>
  //       <h2 className='text-2xl mb-3'>This is my website</h2>
  //       <p className='bg-gray-200 p-2 shadow rounded-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum asperiores debitis qui omnis rerum quam repellat reiciendis quas dolor excepturi saepe deserunt suscipit iusto, nam obcaecati earum reprehenderit eveniet nihil?</p>
  //     </main>
  //     <Footer />
  //   </div>
  // )

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/posts/:postId" element={<PostDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App