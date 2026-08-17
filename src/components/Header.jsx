


import { useAppContext } from '../AppContext'

const Header = () => {


    const {counter} = useAppContext()

    return (
        <header className='bg-gray-900 text-white py-4'>
            <div className='container mx-auto flex items-center justify-between'>
                <h1 className='text-4xl font-bold'>Logo</h1>
                <button>Counter Click {counter}</button>
                <nav>
                    welcome <span className='bg-blue-700 px-3 py-1 rounded-md uppercase font-semibold'>TestName</span>
                </nav>
            </div>
        </header>
    )
}

export default Header