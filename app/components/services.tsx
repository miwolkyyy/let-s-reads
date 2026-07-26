import books from "@/list.json";

function Services() {
  return (
    <>
      <h1 className="text-center my-3 mt-6 text-4xl capitalize font-semibold">list book</h1>
      <div id="listbook" className="carousel carousel-center rounded-box mt">
        {books.map((book, id) => {
          return (
            <div className="carausel-item px-3 shadow-xl py-1.5" key={id}>
              <div className="card bg-base-100 w-46 shadow-sm px-2 py-1.5 items-center grow">
                <figure>
                  <img src={`${book.src}`} alt="books" className="rounded-box" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title text-center">{book.name}</h2>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Services;
