console.log("Сайт загружен!");
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        console.log(`Вы нажали на ссылку: ${link.href}`);
    });
});
document.querySelector('.header').style.backgroundColor = 'lightblue';
const footerDateElement = document.querySelector('.site-footer p:nth-child(2)');
const CurrentDate = new Date().toLocaleDateString();
footerDateElement.textContent += ` ${CurrentDate}`;
const MockPosts = [
    { id: 1, title: "Пост 1", content: "информация в посте", tags: ["мог1", "пост1"], date: "2025-04-1", views: 100 },
    { id: 2, title: "Пост 2", content: "Иноформация о посте", tags: ["Мог2", "Пост2"], date: "2025-04-2", views: 200 },
    { id: 3, title: "Пост 3", content: "Информация о посте.", tags: ["Мог3", "Пост 3"], date: "2025-04-3", views: 300 },
    { id: 4, title: "Пост 4", content: "информация о посте", tags: ["Мог 4", "Пост 4"], date: "2025-04-4", views: 400},
    { id: 5, title: "Пост 5", content: "Информация о посте", tags: ["Мог 5", "Пост 5"], date: "2025-04-5", views: 500 }
  ];
const PostListElement = document.getElementById('Postlist');
const SearchInput= document.getElementById('PostSearch');
const SortBySelect = document.getElementById('SortBy');
let SearchTimeOut;
function DisplayPosts(posts)
{
    PostsListElement.innerHTML='';
    if (posts.length === 0) {
      postsListElement.innerHTML = '<p class="NoResults">По вашему запросу ничего не найдено</p>';
      return;
    }
    posts.forEach(post => {
      const PostElement = document.createElement('article');
      PostElement.classList.add('post-item');
      PostElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <p><strong>Теги:</strong> ${post.tags.join(', ')}</p>
        <small>Дата: ${post.date} | Просмотры: ${post.views}</small>
      `;
      PostsListElement.appendChild(postElement);
    });
}
function FilterAndSortPost()
{
    const SearchTerm = SearchInput.value.toLowerCase();
    const SearchBy = SortBySelect.value;
    let FilteredPosts = MockPosts;
    if (SearchTerm) {
      filtered = MockPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm) 
      );
    }

    filtered = filtered.sort((a, b) => {
      if (SortBy === 'Пост1')
        {
          return new Date(b.date) - new Date(a.date);
        } 
      if (SortBy === 'Пост2')
        {
            return new Date(a.date) - new Date(b.date);
        } 
      if (SortBy === 'Пост 3') 
      {
        return b.views - a.views;
      }
        
      if (SortBy === 'Пост 4') 
        {
            return a.views - b.views;
        }
      return 0;
    });

    displayPosts(filtered);
  }

   SearchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    SearchTimeOut = setTimeout(() => {
      filterAndSortPosts(); 
    }, 300);
  });
  sort.SortBySelect.addEventListener('Change',()=>
  {
    filterAndSortPosts();
  });
  filterAndSortPosts();
  
    

  

