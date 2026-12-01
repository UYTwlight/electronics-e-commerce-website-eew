import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ProductFilter from "@/components/shop/filter.jsx"
import ProductCard from "@/components/shop/productCard.jsx"
import PaginationSection from '@/components/shop/pagination.jsx'
import { sortOptions } from "@/config"
import { Button } from "@/components/ui/button.jsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.jsx"
import { ArrowUpDownIcon } from 'lucide-react'

const sortMapping = {
  'price-lowtohigh': 'price-asc',
  'price-hightolow': 'price-desc',
  'name-asc': 'productName-asc',  // Updated to match backend field name
  'name-desc': 'productName-desc', // Updated to match backend field name
  'newest': 'createdAt-desc',
  'oldest': 'createdAt-asc'
};

const ShoppingHome = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: Number.MAX_VALUE,
    sortBy: 'newest' // Changed initial sort value
  });

  // Remove the separate sort state and use filters.sortBy instead
  const handleSortChange = (newSort) => {
    setFilters(prev => ({
      ...prev,
      sortBy: newSort
    }));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${import.meta.env.VITE_APP_BACKEND_BASE_URL}/products/get`, {
          params: {
            page: currentPage,
            rowPerPage: 8, // Fixed to match PaginationSection
            sort: sortMapping[filters.sortBy], // Map the sort value
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
            category: filters.category
          },
          withCredentials: true
        });
        
        if (response.data.products) {
          console.log('Fetched products:', response.data.products);
          setProducts(response.data.products);
          setTotalProducts(response.data.totalProducts || response.data.products.length);
        } else {
          setError('Failed to fetch products');
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.response?.data?.message || 'Failed to connect to server');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, filters]);
  
  if (loading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="animate-pulse bg-gray-200 rounded-lg h-64"></div>
      ))}
    </div>
  );

  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className='grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-4 md:p-6'>
      <ProductFilter/>
      <div className="bg-background w-full rounded-lg shadow-sm">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Best Products</h2>
          <div className="flex items-center gap-3">
            <span className='text-muted-foreground'>
              {totalProducts} Products
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <ArrowUpDownIcon className="w-4 h-4"/>
                  <span>Sort by</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuRadioGroup 
                  value={filters.sortBy} 
                  onValueChange={handleSortChange}
                >
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {products.map((product) => (
            <ProductCard 
              product={product} 
              key={product._id}
            />
          ))}
        </div>
        <PaginationSection
          totalProducts={totalProducts}
          productsPerPage={8}
          setCurrentPageNumber={setCurrentPage}
          currentPage={currentPage}
        />
      </div>
    </div>
  )
}

export default ShoppingHome