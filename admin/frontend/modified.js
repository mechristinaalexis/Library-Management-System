
document.addEventListener('DOMContentLoaded', function () {
  const sideMenuItems = document.querySelectorAll('#sidebar .side-menu.top li a');
  const mainContents = document.querySelectorAll('main');


  function switchContent(targetId) {
      mainContents.forEach(mainContent => {
          mainContent.classList.remove('activeContent'); // Hide all main sections
      });
      const targetMain = document.getElementById(targetId);
      targetMain.classList.add('activeContent'); // Show the selected main section
  }


  sideMenuItems.forEach(item => {
      if (item.parentElement.classList.contains('active')) {
          const targetId = item.getAttribute('data-target');
          switchContent(targetId); // Show initial active content (Dashboard)
      }
  });


  sideMenuItems.forEach(item => {
      item.addEventListener('click', function (e) {
          e.preventDefault(); 

    
          sideMenuItems.forEach(menuItem => menuItem.parentElement.classList.remove('active'));
          
          item.parentElement.classList.add('active');
          
          const targetId = item.getAttribute('data-target');
          switchContent(targetId); 
      });
  });
});








  // TOGGLE SIDEBAR
  const menuBar = document.querySelector('#content nav .bx.bx-menu');
  const sidebar = document.getElementById('sidebar');

  if (menuBar && sidebar) {
      menuBar.addEventListener('click', function () {
          sidebar.classList.toggle('hide');
      });
  } else {
      console.error("Sidebar or MenuBar element not found!");
  }



  // Search button toggle behavior for mobile
  // const searchButton = document.querySelector('#content nav form .form-input button');
  // const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
  // const searchForm = document.querySelector('#content nav form');

  // if (searchButton && searchButtonIcon && searchForm) {
  //     searchButton.addEventListener('click', function (e) {
  //         if (window.innerWidth < 576) {
  //             e.preventDefault();
  //             searchForm.classList.toggle('show');
  //             if (searchForm.classList.contains('show')) {
  //                 searchButtonIcon.classList.replace('bx-search', 'bx-x');
  //             } else {
  //                 searchButtonIcon.classList.replace('bx-x', 'bx-search');
  //             }
  //         }
  //     });
  // } else {
  //     console.error("Search button or form elements not found!");
  // }



  // Ensure sidebar is hidden on mobile screen sizes
  if (window.innerWidth < 768 && sidebar) {
      sidebar.classList.add('hide');
  }



  // Handle window resizing
  window.addEventListener('resize', function () {
      if (this.innerWidth > 576) {
          // searchButtonIcon.classList.replace('bx-x', 'bx-search');
          // searchForm.classList.remove('show');
      }

      // Add check before modifying sidebar class
      if (this.innerWidth < 768 && sidebar) {
          sidebar.classList.add('hide');
      }
  });






  // Charts
  console.log('Chart.js script loaded.');
  var ctx = document.getElementById('issuanceChart').getContext('2d');
  var issueBooksCtx = document.getElementById('issueBooksChart').getContext('2d');

  if (!ctx || !issueBooksCtx) {
      console.log("Canvas context not found");
  }

  var issuanceChart = new Chart(ctx, {
      type: 'line',
      data: {
          labels: ['January', 'February', 'March', 'April', 'May'],
          datasets: [{
              label: 'Books Issued',
              data: [30, 40, 60, 80, 100],
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              borderColor: 'rgba(255, 99, 132, 1)',
              borderWidth: 1
          }]
      },
      options: {
          responsive: true,
          scales: {
              y: {
                  beginAtZero: true
              }
          }
      }
  });

  var issueBooksChart = new Chart(issueBooksCtx, {
      type: 'bar',
      data: {
          labels: ['January', 'February', 'March', 'April', 'May'],
          datasets: [{
              label: 'Books Issued',
              data: [10, 20, 30, 40, 50],
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1
          }]
      },
      options: {
          responsive: true,
          scales: {
              y: {
                  beginAtZero: true
              }
          }
      }
  });







  // book img api


  const url = 'https://freebooks-api2.p.rapidapi.com/fetchEbooks/horror/2';
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'd23c766c3fmshba22788c24e5b31p17c2fbjsn507014b1578f',
      'x-rapidapi-host': 'freebooks-api2.p.rapidapi.com'
    }
  };
  
  const fetchBookImageByTitle = async (bookTitle) => {
    try {
      const response = await fetch(url, options);
      const result = await response.json(); // Parse as JSON
      
      // Search for the book by title
      const book = result?.books?.find(b => b.title.toLowerCase() === bookTitle.toLowerCase());
  
      if (book && book.imgUrl) {
        const imgTag = document.getElementById('book-img');
        imgTag.src = book.imgUrl;
        imgTag.alt = book.title;
      } else {
        console.log('Book not found or image URL unavailable');
      }
    } catch (error) {
      console.error('Error fetching the book image:', error);
    }
  };
  
  let bookTitl = document.getElementById('title');
  fetchBookImageByTitle(bookTitl);











// add book popup

// let bookDataArray = [];

// // Load existing book data from localStorage on page load
// if (localStorage.getItem('bookDataArray')) {
//   bookDataArray = JSON.parse(localStorage.getItem('bookDataArray'));
//   console.log('Loaded Book Data from localStorage:', bookDataArray);
// }

// // Add book popup
// const addBookBtn = document.getElementById('addBookBtn');
// const bookFormPopup = document.querySelector('.popup');

// // Show the form popup when "Add Book" button is clicked
// addBookBtn.addEventListener('click', () => {
//   bookFormPopup.style.display = "flex";
// });

// // Handle form submission
// document.getElementById('book-form').addEventListener('submit', function (e) {
//   e.preventDefault(); // Prevent the default form submission behavior

//   const formData = new FormData(e.target);

//   // Convert FormData to an object
//   let bookData = {};
//   formData.forEach((value, key) => {
//     bookData[key] = value;
//   });

//   // Add the book object to the bookDataArray
//   bookDataArray.push(bookData);

//   // Save the updated array to localStorage
//   localStorage.setItem('bookDataArray', JSON.stringify(bookDataArray));

//   console.log('Book Data Added:', bookData);
//   console.log('Current Book Data Array:', bookDataArray);

//   // Reset the form
//   e.target.reset();

//   // Hide the form popup
//   bookFormPopup.style.display = 'none';
// });

// console.log('Current Book Data Array:', bookDataArray);













// Book class
class Book {
  constructor(title, author, id, genre = 'N/A', rackNo, dateOfPurchase) {
    this.title = title;
    this.author = author;
    this.id = id;
    this.genre = genre;
    this.rackNo = rackNo;
    this.dateOfPurchase = dateOfPurchase;
    this.isAvailable = true;
  }
}

// BookManager class
class BookManager {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    console.log("Book added successfully:", book);
  }

  deleteBook(id) {
    this.books = this.books.filter(book => book.id !== id);
    console.log(`Book with ID ${id} deleted successfully.`);
  }

  getBooks() {
    return this.books;
  }
}


// Initialize BookManager
const bookManager = new BookManager();

// Load existing book data from localStorage
if (localStorage.getItem('bookDataArray')) {
  const storedBooks = JSON.parse(localStorage.getItem('bookDataArray'));
  storedBooks.forEach(bookData => {
    const { title, author, id, genre, rackNo, dateOfPurchase, isAvailable } = bookData;
    const book = new Book(title, author, id, genre, rackNo, dateOfPurchase);
    book.isAvailable = isAvailable;
    bookManager.addBook(book);
  });
  console.log("Loaded books from localStorage:", bookManager.books);
}


// Render a single book card and append it to .bookstock-content
function renderBookCard(book) {
  const bookStockContent = document.querySelector('.bookstock-content');

  const bookCard = document.createElement('div');
  bookCard.classList.add('book-card');

  // Book image
  const bookImgContainer = document.createElement('div');
  bookImgContainer.classList.add('book-img');
  const bookImg = document.createElement('img');
  bookImg.id = 'book-img';
  bookImg.src = "path-to-book-image.jpg"; // Replace with actual image path
  bookImgContainer.appendChild(bookImg);

  // Book details
  const bookInfos = document.createElement('div');
  bookInfos.classList.add('book-infos');

  // Title
  const bookTitle = document.createElement('div');
  bookTitle.classList.add('book-info');
  bookTitle.id = 'title';
  bookTitle.innerHTML = book.title;
  bookInfos.appendChild(bookTitle);

  // Author
  const bookAuthor = document.createElement('div');
  bookAuthor.classList.add('book-info');
  bookAuthor.innerHTML = `author -- <span id="autor">${book.author}</span>`;
  bookInfos.appendChild(bookAuthor);

  // Genre
  const bookGenre = document.createElement('div');
  bookGenre.classList.add('book-info');
  bookGenre.id = 'genre';
  bookGenre.textContent = book.genre;
  bookInfos.appendChild(bookGenre);

  // Additional details
  const bookDetails = document.createElement('div');
  bookDetails.classList.add('book-info');
  bookDetails.id = 'book-details';
  bookDetails.innerHTML = `
    <div class="b">Rack number <span id="rack-no">- ${book.rackNo}</span></div>
    <div class="b">Date <span id="dop">${book.dateOfPurchase}</span></div>
  `;
  bookInfos.appendChild(bookDetails);

  // Book ID
  const bookId = document.createElement('div');
  bookId.id = 'book-id';
  bookId.textContent = book.id;
  bookInfos.appendChild(bookId);

  // Bottom section
  const bottomSection = document.createElement('div');
  bottomSection.id = 'bottom';

  // Availability checkbox
  const availabilityLabel = document.createElement('label');
  availabilityLabel.innerHTML = `
    <p>Book Available</p>
    <input type="checkbox" name="subscribe" value="newsletter" ${book.isAvailable ? 'checked' : ''}>
  `;
  bottomSection.appendChild(availabilityLabel);

  // Delete button
  const deleteButton = document.createElement('div');
  const deleteBtn = document.createElement('button');
  deleteBtn.id = 'deleteBook';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    deleteBookById(book.id);
  });
  deleteButton.appendChild(deleteBtn);
  bottomSection.appendChild(deleteButton);

  // Assemble book card
  bookCard.appendChild(bookImgContainer);
  bookCard.appendChild(bookInfos);
  bookCard.appendChild(bookId);
  bookCard.appendChild(bottomSection);

  // Append to the book stock container
  bookStockContent.appendChild(bookCard);
}



// Delete a book by ID
function deleteBookById(bookId) {
  bookManager.deleteBook(bookId);

  // Sync with localStorage
  updateLocalStorage();

  // Re-render all books
  document.querySelector('.bookstock-content').innerHTML = '';
  bookManager.getBooks().forEach(renderBookCard);
}




// // Add book functionality (form submission)
// document.getElementById('book-form').addEventListener('submit', function (e) {
//   e.preventDefault();

//   const formData = new FormData(e.target);
//   const bookData = {};
//   formData.forEach((value, key) => {
//     bookData[key] = value;
//   });

//   console.log('Form Data:', bookData); // Debugging form data

//   const newBook = new Book(
//     bookData.bookTitle,
//     bookData.author,
//     parseInt(bookData.bookId), 
//     bookData.genre,
//     bookData.rackNumber1, 
//     bookData.yearOfPur 
//   );

//   bookManager.addBook(newBook);

//   // Sync with localStorage
//   updateLocalStorage();

//   // Render the new book
//   renderBookCard(newBook);

//   // Reset form and hide add book popup
//   e.target.reset();
//   document.querySelector('.popup-addbook').style.display = 'none';
// });

// // Update localStorage with current books
// function updateLocalStorage() {
//   localStorage.setItem('bookDataArray', JSON.stringify(bookManager.getBooks()));
// }

// // Show add book form popup
// document.getElementById('addBookBtn').addEventListener('click', () => {
//   document.querySelector('.popup-addbook').style.display = 'flex';
// });

// // Initial rendering of existing books
// bookManager.getBooks().forEach(renderBookCard);


document.getElementById('book-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const bookData = {};
  formData.forEach((value, key) => {
    bookData[key] = value;
  });

  console.log("Form Data:", bookData); // Debugging form data

  const newBook = new Book(
    bookData.bookTitle,
    bookData.author,
    parseInt(bookData.bookId),
    bookData.genre,
    bookData.rackNumber1,
    bookData.yearOfPur
  );

  console.log("New Book Object:", newBook); // Debugging book object

  fetch('http://localhost:5000/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBook),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("Book added successfully:", data);
      bookManager.addBook(newBook);
      renderBookCard(newBook);
      e.target.reset();
      document.querySelector('.popup-addbook').style.display = "none";
    })
    .catch((err) => console.error("Error adding book:", err));
});


function updateLocalStorage() {
  localStorage.setItem('bookDataArray', JSON.stringify(bookManager.getBooks()));
}


document.getElementById('addBookBtn').addEventListener('click', () => {
  document.querySelector('.popup-addbook').style.display = 'flex';
});


bookManager.getBooks().forEach(renderBookCard);



























// search book

document.querySelector('.search-input').addEventListener('input', function (e) {
  const query = e.target.value.toLowerCase();
  const searchContainer = document.querySelector('.search-container');

  // Clear previous search results
  searchContainer.innerHTML = '';

  // Filter books by title or ID
  const matchingBooks = bookManager.getBooks().filter(book => {
    return (
      book.title.toLowerCase().includes(query) ||
      book.id.toString().includes(query)
    );
  });

  matchingBooks.forEach(book => {
    renderBookCardToContainer(book, searchContainer);
  });
});


function renderBookCardToContainer(book, container) {
  const bookCard = document.createElement('div');
  bookCard.classList.add('searchbook-card');

  // Book image
  const bookImgContainer = document.createElement('div');
  bookImgContainer.classList.add('book-img');
  const bookImg = document.createElement('img');
  bookImg.id = 'book-img';
  bookImg.src = "path-to-book-image.jpg"; // Replace with actual image path
  bookImgContainer.appendChild(bookImg);

  // Book details
  const bookInfos = document.createElement('div');
  bookInfos.classList.add('book-infos');

  // Title
  const bookTitle = document.createElement('div');
  bookTitle.classList.add('book-info');
  bookTitle.id = 'title';
  bookTitle.innerHTML = book.title;
  bookInfos.appendChild(bookTitle);

  // Author
  const bookAuthor = document.createElement('div');
  bookAuthor.classList.add('book-info');
  bookAuthor.innerHTML = `author -- <span id="autor">${book.author}</span>`;
  bookInfos.appendChild(bookAuthor);

  // Genre
  const bookGenre = document.createElement('div');
  bookGenre.classList.add('book-info');
  bookGenre.id = 'genre';
  bookGenre.textContent = book.genre;
  bookInfos.appendChild(bookGenre);

  // Additional details
  const bookDetails = document.createElement('div');
  bookDetails.classList.add('book-info');
  bookDetails.id = 'book-details';
  bookDetails.innerHTML = `
    <div class="b">Rack number <span id="rack-no">- ${book.rackNo}</span></div>
    <div class="b">Date <span id="dop">${book.dateOfPurchase}</span></div>
  `;
  bookInfos.appendChild(bookDetails);

  // Book ID
  const bookId = document.createElement('div');
  bookId.id = 'book-id';
  bookId.textContent = book.id;
  bookInfos.appendChild(bookId);

  // Bottom section
  const bottomSection = document.createElement('div');
  bottomSection.id = 'bottom';

  // Availability checkbox
  const availabilityLabel = document.createElement('label');
  availabilityLabel.innerHTML = `
    <p>Book Available</p>
    <input type="checkbox" name="subscribe" value="newsletter" ${book.isAvailable ? 'checked' : ''}>
  `;
  bottomSection.appendChild(availabilityLabel);


  bookCard.appendChild(bookImgContainer);
  bookCard.appendChild(bookInfos);
  bookCard.appendChild(bookId);
  bookCard.appendChild(bottomSection);

  container.appendChild(bookCard);
}




















// issue book
let selectedRow = null;  // To track the row being edited

document.getElementById('issueBookBtn').addEventListener('click', () => {
  document.querySelector('.popup-issuebook').style.display = 'flex';
  resetForm();  
});


document.getElementById('issue-form').addEventListener('submit', function (e) {
  e.preventDefault();  // Prevent default form submission

  const formData = new FormData(e.target);
  const issueBookData = {};
  formData.forEach((value, key) => {
    issueBookData[key] = value;
  });


  if (selectedRow == null) {
    insertNewRecord(issueBookData);
  } else {
    updateRecord(issueBookData);
  }

  // Save updated data to localStorage
  saveTableData();

  
  document.querySelector('.popup-issuebook').style.display = 'none';
  resetForm();  
});

// Insert a new row into the table
function insertNewRecord(data) {
  const table = document.getElementById("issueTable").getElementsByTagName('tbody')[0];
  const newRow = table.insertRow(table.length);
  newRow.insertCell(0).innerHTML = data.studentName;
  newRow.insertCell(1).innerHTML = data.issueBookTitle;
  newRow.insertCell(2).innerHTML = data.bookId;
  newRow.insertCell(3).innerHTML = data.contactnumber;
  newRow.insertCell(4).innerHTML = data.issueDate;
  newRow.insertCell(5).innerHTML = data.returnDate;


  // Action buttons (Edit/Delete)
  const actionCell = newRow.insertCell(6);
  actionCell.style.display = "flex";
  actionCell.style.alignItems = "center";
  actionCell.style.justifyContent = "center";
  actionCell.style.gap = "5px";
  actionCell.innerHTML = `<a href="javascript:void(0)" style="background-color: #14213D; color: white; font-size: 12px; padding:3px 8px; border-radius: 5px;" onClick="onEdit(this)">Edit</a> | 
                          <a href="javascript:void(0)" style="background-color: rgb(143, 27, 27); color: white; font-size: 12px; padding:3px; border-radius: 5px;" onClick="onDelete(this)">Delete</a>`;
}

// Edit an existing row
function onEdit(td) {
  selectedRow = td.parentElement.parentElement;  
  document.querySelector('.popup-issuebook').style.display = 'flex';  
  
  // Log the row's data to debug
  console.log("Selected Row:", selectedRow); 
  console.log("Row Data:");
  console.log("Student Name:", selectedRow.cells[0].innerHTML);
  console.log("Book Title:", selectedRow.cells[1].innerHTML);
  console.log("Book ID:", selectedRow.cells[2].innerHTML);
  console.log("Contact Number:", selectedRow.cells[3].innerHTML);
  console.log("Issue Date:", selectedRow.cells[4].innerHTML);
  console.log("Return Date:", selectedRow.cells[5].innerHTML);

  // Populate the form with the current row's data
  document.getElementById('studentName').value = selectedRow.cells[0].innerHTML;
  document.getElementById('issueBookTitle').value = selectedRow.cells[1].innerHTML;  // Book Title
  document.getElementById('bookId').value = selectedRow.cells[2].innerHTML;
  document.getElementById('contactnumber').value = selectedRow.cells[3].innerHTML;
  document.getElementById('issueDate').value = selectedRow.cells[4].innerHTML;
  document.getElementById('returnDate').value = selectedRow.cells[5].innerHTML;
}

// Update the selected row with the new data after editing
function updateRecord(formData) {
  selectedRow.cells[0].innerHTML = formData.studentName;
  selectedRow.cells[1].innerHTML = formData.issueBookTitle;
  selectedRow.cells[2].innerHTML = formData.bookId;
  selectedRow.cells[3].innerHTML = formData.contactnumber;
  selectedRow.cells[4].innerHTML = formData.issueDate;
  selectedRow.cells[5].innerHTML = formData.returnDate;
  selectedRow = null;  // Reset selected row after updating
}

// Reset form fields (for adding or editing)
function resetForm() {
  document.getElementById('studentName').value = '';
  document.getElementById('issueBookTitle').value = '';
  document.getElementById('bookId').value = '';
  document.getElementById('contactnumber').value = '';
  document.getElementById('issueDate').value = '';
  document.getElementById('returnDate').value = '';
  selectedRow = null;  // Clear selected row after reset
}

// Delete a row from the table
function onDelete(td) {
  if (confirm('Are you sure you want to delete this record?')) {
    const row = td.parentElement.parentElement;
    document.getElementById('issueTable').deleteRow(row.rowIndex);
    resetForm(); 
    saveTableData(); 
  }
}


// Save table data to localStorage 
function saveTableData() {
  const table = document.getElementById("issueTable").getElementsByTagName('tbody')[0];
  const rows = table.rows;
  let tableData = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    tableData.push({
      studentName: row.cells[0].innerHTML,
      issueBookTitle: row.cells[1].innerHTML,
      bookId: row.cells[2].innerHTML,
      contactnumber: row.cells[3].innerHTML,
      issueDate: row.cells[4].innerHTML,
      returnDate: row.cells[5].innerHTML,
    });
  }
  localStorage.setItem('issueBookData', JSON.stringify(tableData));
}

// Load table data from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
  const tableData = JSON.parse(localStorage.getItem('issueBookData'));
  if (tableData) {
    tableData.forEach(data => insertNewRecord(data));
  }
});












document.getElementById('downloadBtn').addEventListener('click', function () {

  const chartContent = document.querySelector('.main-content');
  

  // Define the options for html2pdf
  const options = {
    margin: 0, 
    filename: 'UI-Content.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 1 }, 
    jsPDF: { unit: 'px', format: 'a4', orientation: 'landscape' }
  };

  // Generate the PDF
  html2pdf().set(options).from(chartContent).save();
});



















const bookManager1 = new BookManager();


fetch('http://localhost:5000/books')
  .then(response => response.json())
  .then(books => {
    books.forEach(book =>{
      const {id, title, author, genre, rackNo, dateOfPurchase, isAvailable} = book;
      const bookObj = new Book(title, author, id, genre, rackNo, dateOfPurchase);
      bookObj.isAvailable = isAvailable;
      bookManager.addBook(bookObj);
    });

    console.log("Loaded books from mysql", bookManager.books);
    bookManager.getBooks().forEach(renderBookCard);
  })
  .catch(err => console.log("Error fetching books", err));



  // add book

  document.getElementById('book-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const bookData = {};
    formData.forEach((value, key) => {
      bookData[key] = value;
    });

    const newBook = new Book(
    bookData.bookTitle,
    bookData.author,
    parseInt(bookData.bookId),
    bookData.genre,
    bookData.rackNumber1,
    bookData.yearOfPur
  );

  fetch('http://localhost:5000/books', {
    method: 'POST',
    hearders: {'Content-type': 'application.json'},
    body: JSON.stringify(newBook)
  })
  .then(()=>{
    bookManager.addBook(newBook);
    renderBookCard(newBook);
    e.target.reset();
    document.querySelector('.popup-addbook').style.display = "none";
  })
  .catch(err => console.error("error in adding books", err));

  });  



  

