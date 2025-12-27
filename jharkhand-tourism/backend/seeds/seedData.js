require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Destination = require('../src/models/Destination');
const Event = require('../src/models/Event');
const Product = require('../src/models/Product');

// Sample destinations data for Jharkhand
const destinations = [
    {
        name: 'Hundru Falls',
        category: 'waterfalls',
        description: 'Hundru Falls is a spectacular waterfall located near Ranchi. The waterfall is created by the Subarnarekha River and drops from a height of 98 meters (322 feet), making it one of the highest waterfalls in Jharkhand. The surrounding area is covered with dense forests and offers a serene environment for nature lovers.',
        images: [
            'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
            'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800',
        ],
        location: {
            address: 'Hundru, Ranchi, Jharkhand 835204',
            coordinates: { lat: 23.4362, lng: 85.5847 },
        },
        timings: '6:00 AM - 6:00 PM',
        entryFee: '₹20 per person',
        bestTimeToVisit: 'July to October (Monsoon and Post-Monsoon)',
        averageRating: 4.5,
        totalReviews: 0,
    },
    {
        name: 'Jonha Falls',
        category: 'waterfalls',
        description: 'Also known as Gautamdhara Falls, Jonha Falls is a beautiful waterfall located about 40 km from Ranchi. The waterfall cascades from a height of 43 meters and is surrounded by lush green forests. According to legend, Lord Buddha meditated here, making it a spiritual destination as well.',
        images: [
            'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
        ],
        location: {
            address: 'Jonha, Ranchi, Jharkhand 835222',
            coordinates: { lat: 23.2833, lng: 85.4167 },
        },
        timings: '7:00 AM - 5:00 PM',
        entryFee: '₹15 per person',
        bestTimeToVisit: 'August to November',
        averageRating: 4.3,
        totalReviews: 0,
    },
    {
        name: 'Baidyanath Temple',
        category: 'temples',
        description: 'Baidyanath Temple, also known as Baba Baidyanath Dham, is one of the twelve Jyotirlingas and is located in Deoghar. This ancient temple dedicated to Lord Shiva attracts millions of devotees every year, especially during the holy month of Shravan. The temple complex houses 22 other temples.',
        images: [
            'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800',
            'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
        ],
        location: {
            address: 'Baidyanath Dham, Deoghar, Jharkhand 814112',
            coordinates: { lat: 24.4896, lng: 86.6983 },
        },
        timings: '4:00 AM - 3:30 PM, 6:00 PM - 9:00 PM',
        entryFee: 'Free',
        bestTimeToVisit: 'July to August (Shravan Month)',
        averageRating: 4.8,
        totalReviews: 0,
    },
    {
        name: 'Jagannath Temple Ranchi',
        category: 'temples',
        description: 'The Jagannath Temple in Ranchi is a replica of the famous Puri Jagannath Temple. Built in 1691, this temple is dedicated to Lord Jagannath and is situated on a small hillock. The annual Rath Yatra is a major attraction, drawing thousands of devotees.',
        images: [
            'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
            'https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800',
        ],
        location: {
            address: 'Jagannathpur, Ranchi, Jharkhand 834001',
            coordinates: { lat: 23.3667, lng: 85.3167 },
        },
        timings: '5:00 AM - 12:00 PM, 4:00 PM - 9:00 PM',
        entryFee: 'Free',
        bestTimeToVisit: 'June to July (Rath Yatra)',
        averageRating: 4.6,
        totalReviews: 0,
    },
    {
        name: 'Betla National Park',
        category: 'wildlife',
        description: 'Betla National Park is one of the first national parks in India to become a tiger reserve under Project Tiger. Located in the Palamu district, the park is home to tigers, elephants, leopards, sloth bears, and various species of deer. The park also features ancient forts and scenic landscapes.',
        images: [
            'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
            'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
            'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800',
        ],
        location: {
            address: 'Betla, Latehar, Jharkhand 829202',
            coordinates: { lat: 23.8667, lng: 84.1833 },
        },
        timings: '6:00 AM - 5:00 PM (Closed on Holi)',
        entryFee: '₹100 per person (Indians), ₹500 (Foreigners)',
        bestTimeToVisit: 'November to March',
        averageRating: 4.4,
        totalReviews: 0,
    },
    {
        name: 'Dalma Wildlife Sanctuary',
        category: 'wildlife',
        description: 'Dalma Wildlife Sanctuary is located in the Dalma Hills and is known for its elephant population. The sanctuary is home to various species including leopards, barking deer, sloth bears, and numerous bird species. The scenic beauty and trekking opportunities make it a popular destination.',
        images: [
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
            'https://images.unsplash.com/photo-1551244072-c6a48f9d4e9f?w=800',
        ],
        location: {
            address: 'Dalma Hills, Jamshedpur, Jharkhand 832108',
            coordinates: { lat: 22.8833, lng: 86.1167 },
        },
        timings: '6:00 AM - 6:00 PM',
        entryFee: '₹50 per person',
        bestTimeToVisit: 'October to March',
        averageRating: 4.2,
        totalReviews: 0,
    },
    {
        name: 'Tagore Hill',
        category: 'heritage',
        description: 'Tagore Hill is a historic hillock in Ranchi where Rabindranath Tagore, the Nobel laureate, used to spend time during his visits. The hill offers panoramic views of the city and houses a temple dedicated to Lord Shiva. It is a perfect spot for morning walks and meditation.',
        images: [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
            'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
        ],
        location: {
            address: 'Morabadi, Ranchi, Jharkhand 834008',
            coordinates: { lat: 23.3833, lng: 85.3333 },
        },
        timings: '5:00 AM - 8:00 PM',
        entryFee: 'Free',
        bestTimeToVisit: 'October to March',
        averageRating: 4.1,
        totalReviews: 0,
    },
    {
        name: 'Patratu Valley',
        category: 'heritage',
        description: 'Patratu Valley is a scenic valley known for its beautiful landscapes and the Patratu Dam. The valley offers stunning views, especially during sunrise and sunset. It is an ideal destination for nature photography and picnics.',
        images: [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
            'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
        ],
        location: {
            address: 'Patratu, Ramgarh, Jharkhand 829143',
            coordinates: { lat: 23.6667, lng: 85.3333 },
        },
        timings: 'Open 24 hours',
        entryFee: 'Free',
        bestTimeToVisit: 'September to February',
        averageRating: 4.3,
        totalReviews: 0,
    },
    {
        name: 'Tribal Culture Museum',
        category: 'culture',
        description: 'The Tribal Culture Museum in Ranchi showcases the rich cultural heritage of Jharkhand\'s tribal communities. The museum displays traditional artifacts, costumes, musical instruments, and exhibits on tribal lifestyle, festivals, and customs.',
        images: [
            'https://images.unsplash.com/photo-1566127444979-b3d2b64d6e66?w=800',
            'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800',
        ],
        location: {
            address: 'Morabadi, Ranchi, Jharkhand 834008',
            coordinates: { lat: 23.3700, lng: 85.3300 },
        },
        timings: '10:00 AM - 5:00 PM (Closed on Mondays)',
        entryFee: '₹20 per person',
        bestTimeToVisit: 'Year-round',
        averageRating: 4.0,
        totalReviews: 0,
    },
    {
        name: 'Netarhat',
        category: 'heritage',
        description: 'Known as the "Queen of Chotanagpur", Netarhat is a hill station famous for its sunrise and sunset views. The town is surrounded by dense forests and offers a cool climate throughout the year. It is also home to the Netarhat Residential School.',
        images: [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
            'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800',
            'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
        ],
        location: {
            address: 'Netarhat, Latehar, Jharkhand 829203',
            coordinates: { lat: 23.4667, lng: 84.2667 },
        },
        timings: 'Open 24 hours',
        entryFee: 'Free',
        bestTimeToVisit: 'October to March',
        averageRating: 4.7,
        totalReviews: 0,
    },
];

// Sample events data
const events = [
    {
        title: 'Sarhul Festival',
        description: 'Sarhul is one of the most important festivals of the tribal communities in Jharkhand. It marks the beginning of the new year and celebrates the worship of nature, particularly the Sal tree. The festival involves traditional dances, music, and rituals.',
        date: new Date('2025-03-15'),
        endDate: new Date('2025-03-17'),
        location: 'Throughout Jharkhand',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        category: 'cultural',
    },
    {
        title: 'Karma Festival',
        description: 'Karma is a harvest festival celebrated by tribal communities to worship the Karma deity for good harvest and prosperity. The festival features traditional Karma dance performed around the Karma tree.',
        date: new Date('2025-08-20'),
        endDate: new Date('2025-08-22'),
        location: 'Tribal villages across Jharkhand',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        category: 'cultural',
    },
    {
        title: 'Tusu Parab',
        description: 'Tusu Parab is a harvest festival celebrated in the winter season. Women carry beautifully decorated Tusu idols and immerse them in rivers or ponds. The festival is marked by folk songs, dances, and community feasts.',
        date: new Date('2025-01-14'),
        location: 'Rural areas of Jharkhand',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        category: 'festival',
    },
    {
        title: 'Rath Yatra at Jagannath Temple',
        description: 'The annual Rath Yatra at Jagannath Temple in Ranchi is a grand celebration where the deities are taken out in a procession on decorated chariots. Thousands of devotees participate in pulling the chariots.',
        date: new Date('2025-07-10'),
        location: 'Jagannath Temple, Ranchi',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
        category: 'religious',
    },
    {
        title: 'Chhau Dance Festival',
        description: 'Chhau is a traditional masked dance form that depicts stories from Hindu epics. The festival showcases performances by skilled artists and is a visual treat with elaborate costumes and masks.',
        date: new Date('2025-04-05'),
        endDate: new Date('2025-04-07'),
        location: 'Seraikela, Jharkhand',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        category: 'cultural',
    },
    {
        title: 'Jharkhand Foundation Day',
        description: 'Jharkhand Foundation Day commemorates the formation of Jharkhand state on November 15, 2000. The day is celebrated with cultural programs, exhibitions, and various events showcasing the state\'s heritage.',
        date: new Date('2025-11-15'),
        location: 'Ranchi and major cities',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        category: 'cultural',
    },
];

// Sample products data
const products = [
    {
        name: 'Dokra Metal Craft',
        description: 'Dokra is an ancient metal casting technique used by tribal artisans to create beautiful figurines, jewelry, and decorative items. Each piece is unique and handcrafted using the lost-wax casting method.',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
        category: 'handicraft',
        artisan: 'Tribal Artisans Collective',
        region: 'Khunti District',
        inStock: true,
    },
    {
        name: 'Tussar Silk Saree',
        description: 'Handwoven Tussar silk sarees from Jharkhand are known for their natural golden sheen and rich texture. These sarees are woven by skilled weavers and feature traditional tribal motifs.',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
        category: 'textile',
        artisan: 'Jharkhand Silk Weavers',
        region: 'Dumka',
        inStock: true,
    },
    {
        name: 'Tribal Jewelry Set',
        description: 'Authentic tribal jewelry made from brass and beads, featuring traditional designs worn by tribal women during festivals and ceremonies. Includes necklace, earrings, and bangles.',
        price: 2000,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
        category: 'jewelry',
        artisan: 'Santhal Artisans',
        region: 'Santhal Parganas',
        inStock: true,
    },
    {
        name: 'Bamboo Handicrafts',
        description: 'Eco-friendly bamboo products including baskets, lampshades, and decorative items. These are handcrafted by tribal communities using sustainable bamboo from local forests.',
        price: 800,
        image: 'https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800',
        category: 'handicraft',
        artisan: 'Bamboo Craft Cooperative',
        region: 'West Singhbhum',
        inStock: true,
    },
    {
        name: 'Paitkar Paintings',
        description: 'Traditional Paitkar scroll paintings depicting mythological stories and tribal folklore. These paintings are created using natural colors on cloth or paper.',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800',
        category: 'art',
        artisan: 'Paitkar Artists Group',
        region: 'Dumka',
        inStock: true,
    },
    {
        name: 'Terracotta Pottery',
        description: 'Handmade terracotta pottery including pots, vases, and decorative items. These are crafted using traditional techniques passed down through generations.',
        price: 600,
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800',
        category: 'pottery',
        artisan: 'Pottery Artisans Collective',
        region: 'Hazaribagh',
        inStock: true,
    },
    {
        name: 'Tribal Masks',
        description: 'Decorative tribal masks used in traditional Chhau dance performances. These masks are hand-carved and painted with vibrant colors.',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1566127444979-b3d2b64d6e66?w=800',
        category: 'handicraft',
        artisan: 'Chhau Mask Makers',
        region: 'Seraikela',
        inStock: true,
    },
    {
        name: 'Handwoven Shawl',
        description: 'Warm and comfortable handwoven shawls made from natural fibers. Perfect for the winter season, featuring traditional tribal patterns.',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800',
        category: 'textile',
        artisan: 'Weaver\'s Cooperative',
        region: 'Ranchi',
        inStock: true,
    },
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Destination.deleteMany();
        await Event.deleteMany();
        await Product.deleteMany();

        console.log('Cleared existing data...');

        // Insert new data
        await Destination.insertMany(destinations);
        console.log('✓ Destinations seeded successfully');

        await Event.insertMany(events);
        console.log('✓ Events seeded successfully');

        await Product.insertMany(products);
        console.log('✓ Products seeded successfully');

        console.log('\n✓ Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
