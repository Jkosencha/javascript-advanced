const student = {
  name: "John",
  grade: "A",
  age: 20
};

// Object.keys
Object.keys(student).forEach((key) => {
  console.log(key, student[key]);
});

// Object.entries
Object.entries(student).forEach(([key, value]) => {
  console.log(key, value);
});

// OBJECT WITH NESTED OBJECTS + ARRAYS
const person = {
	firstName: 'Jane',
	lastName: 'Doe',
	age: 50,
	gender: 'Female',
	phone: '0712345678',
	email: 'jane@doe.com',
	isWealthy: false,
	course: {
		name: 'Software Engineering',
		school: 'Moringa School',
	},
	movies: [
		'Pulp Fiction',
		'Fight Club',
		'A Quiet Place',
		{
			genre: 'Fantasy',
			movies: [
				'Harry Potter',
				'Legend of the Seeker',
				'Lord of the rings',
			],
		},
	],
};

console.log(person.movies[3].movies[2]);



// ARRAY OF OBJECTS WITH NESTED ARRAYS
const music = [
	{
		genre: 'Hip-Hop',
		list: [
			{
				artist: 'Kanye West',
				music: [
					{
						date: '12/10/2023',
						title: 'Donda',
					},
				],
			},
			{
				artist: 'Drake',
				music: [
					{
						date: '12/10/2025',
						title: "god's plan",
					},
				],
			},
		],
	},
];

console.log(music[0].list[1].music[0].title);

music[0].list.forEach(artist => {
  artist.music.forEach(song => {
    console.log(song.title);
  });
});