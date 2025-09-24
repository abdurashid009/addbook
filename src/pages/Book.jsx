import React, { useEffect, useState } from 'react'




const Book = () => {
    const [books, setBooks] = useState([])
    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const [description, setDescription] = useState("")
    const [images, setImages] = useState("")
    const handleSubmit = async (e) => {
        e.preventDefault()

        const newBook = { title, author, description, images }

        try {
            let res = await fetch("http://localhost:3000/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newBook)
            })

            if (res.ok) {
                let data = await res.json()
                alert("Qo‘shildi ✅", data)

                // State’larni tozalash
                setTitle("")
                setAuthor("")
                setDescription("")
                setImages("")
            }
        } catch (err) {
            console.error("Xatolik:", err)
        }
    }

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                let res = await fetch("http://localhost:3000/books")
                let data = await res.json()
                setBooks(data)
            } catch (err) {
                console.error("Xatolik:", err)
            }
        }

        fetchBooks()
    }, [])
    console.log(books);
    return (

        <div>
            <div className='flex justify-end mb-4'>
                {/* Open the modal using document.getElementById('ID').showModal() method */}
                <button className="btn btn-primary" onClick={() => document.getElementById('my_modal_1').showModal()}>open modal</button>
                <dialog id="my_modal_1" className="modal">
                    <div className="modal-box">
                        <div method="dialog" className='flex flex-col gap-4' >
                            <input type="text" className='input w-full' placeholder='autor' value={author} onChange={(event)=> setAuthor(event.target.value)} />
                            <input type="text" className='input w-full' placeholder='title'  value={title} onChange={(event)=> setTitle(event.target.value)}   />
                            <input type="text" className='input w-full' placeholder='description' value={description} onChange={(event)=> setDescription(event.target.value)} />
                            <input type="text" className='input w-full' placeholder='images' value={images} onChange={(event)=> setImages(event.target.value)} />
                            <div className='flex gap-4 justify-between'>
                                <button className="btn btn-secondary w-max flex justify-end"  onClick={handleSubmit}  >add Book</button>
                                <button className="btn btn-accent w-max flex justify-end" onClick={() => document.getElementById('my_modal_1').close()}   >Close</button>
                            </div>
                        </div>
                    </div>
                </dialog>
            </div>

            <div className='flex  flex-wrap justify-between gap-4'>
                {books.map(item => (
                    <div key={item.id} className=' shadow-lg rounded-2xl px-4 py-2 bg-base-100 w-[45%] flex items-center gap-5' >
                        <img className='w-30 h-30' src={item.images} alt="" />
                        <div className=''>
                            <h2>{item.title}</h2>
                            <h2>{item.author}</h2>
                            <h2>{item.description}</h2>
                        </div>
                    </div>
                ))}




            </div>
        </div>

    )
}

export default Book
