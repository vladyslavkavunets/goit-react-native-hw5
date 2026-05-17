const API_URL = "https://jsonplaceholder.typicode.com/photos?_limit=10";

export const fetchCourses = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Помилка завантаження даних сервера");
    }

    const data = await response.json();

    return data.map((item) => ({
      id: item.id.toString(),
      title: item.title,
      description:
        "Цей курс допоможе вам опанувати нові навички. Детальна інформація доступна всередині.",
      price: `$${(Math.random() * 20 + 10).toFixed(2)} / міс`,
      imageUrl: item.url,
    }));
  } catch (error) {
    console.error("Помилка API:", error);
    throw error;
  }
};
