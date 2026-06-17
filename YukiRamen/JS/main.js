let popular = [
      { name: "Tonkotsu Ramen", img: "https://images.unsplash.com/photo-1598514982841-1c3f4fcd9b63?auto=format&fit=crop&w=600&q=80" },
      { name: "Shoyu Ramen", img: "https://images.unsplash.com/photo-1589308078059-f2553c0bfa8b?auto=format&fit=crop&w=600&q=80" },
      { name: "Miso Ramen", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80" },
      { name: "Chicken Ramen", img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80" }
    ];

    let spicy = [
      { name: "Spicy Tokyo Ramen", img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=600&q=80" },
      { name: "Hell Ramen", img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d52?auto=format&fit=crop&w=600&q=80" },
      { name: "Red Dragon Ramen", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=600&q=80" }
    ];

    let chef = [
      { name: "Black Garlic Ramen", img: "https://images.unsplash.com/photo-1616501268209-edff8e3b0d2c?auto=format&fit=crop&w=600&q=80" },
      { name: "Seafood Ramen", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80" },
      { name: "Wagyu Ramen", img: "https://images.unsplash.com/photo-1604908177453-7462950a6a7b?auto=format&fit=crop&w=600&q=80" }
    ];

    function loadRow(data, elementId) {
      let row = document.getElementById(elementId);
      data.forEach(item => {
        let card = document.createElement("div");
        card.className = "card";
        card.style.backgroundImage = `url(${item.img})`;
        card.innerHTML = `<span>${item.name}</span>`;
        card.onclick = () => alert("Избра: " + item.name);
        row.appendChild(card);
      });
    }

    loadRow(popular, "popular");
    loadRow(spicy, "spicy");
    loadRow(chef, "chef");