import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search } from 'lucide-react';
import { productService } from '../services/productService';
import Loader from '../components/Loader';

const Marketplace = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { label: 'All Products', value: 'all' },
        { label: 'Handicraft', value: 'handicraft' },
        { label: 'Textile', value: 'textile' },
        { label: 'Jewelry', value: 'jewelry' },
        { label: 'Art', value: 'art' },
        { label: 'Pottery', value: 'pottery' },
    ];

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = {};
            if (selectedCategory !== 'all') params.category = selectedCategory;
            const data = await productService.getAll(params);
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm) {
            productService.search(searchTerm).then(setProducts);
        } else {
            fetchProducts();
        }
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Local Marketplace
                </h1>
                <p className="text-gray-600 mb-8">
                    Discover authentic handicrafts and products from local artisans of Jharkhand
                </p>

                {/* Search and Filter */}
                <div className="card p-6 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <button type="submit" className="btn-primary">
                                Search
                            </button>
                        </form>

                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        >
                            {categories.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {products.length === 0 ? (
                    <div className="card p-12 text-center">
                        <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            No products found
                        </h2>
                        <p className="text-gray-600">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-600 mb-6">
                            Found {products.length} product{products.length !== 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <div
                                    key={product._id}
                                    className="card group hover:shadow-xl transition-shadow"
                                >
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <div className="inline-block bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs font-semibold capitalize mb-2">
                                            {product.category}
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                            {product.description}
                                        </p>
                                        {product.artisan && (
                                            <p className="text-xs text-gray-500 mb-2">
                                                By {product.artisan}
                                            </p>
                                        )}
                                        {product.region && (
                                            <p className="text-xs text-gray-500 mb-3">
                                                From {product.region}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-bold text-primary-600">
                                                ₹{product.price}
                                            </span>
                                            {product.inStock ? (
                                                <span className="text-xs text-green-600 font-medium">
                                                    In Stock
                                                </span>
                                            ) : (
                                                <span className="text-xs text-red-600 font-medium">
                                                    Out of Stock
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
