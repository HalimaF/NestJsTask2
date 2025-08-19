import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * Service class for handling product-related business logic.
 * Implements the repository pattern with TypeORM for database operations.
 */
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  /**
   * Creates a new product in the database
   * @param createProductDto - Product creation data
   * @returns Promise<Product> - The created product with auto-generated fields
   */
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productsRepository.create(createProductDto);
    return this.productsRepository.save(product);
  }

  /**
   * Retrieves all products with their associated user information
   * Orders results by creation date (newest first)
   * @returns Promise<Product[]> - Array of all products
   */
  async findAll(): Promise<Product[]> {
    return this.productsRepository.find({
      relations: ['user'],
      order: { createdAt: 'DESC' }
    });
  }

  /**
   * Finds a specific product by ID with user relationship
   * @param id - Product ID to search for
   * @returns Promise<Product> - The found product
   * @throws NotFoundException when product is not found
   */
  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: ['user']
    });
    
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    
    return product;
  }

  async findByUser(userId: number): Promise<Product[]> {
    return this.productsRepository.find({
      where: { userId },
      relations: ['user'],
      order: { createdAt: 'DESC' }
    });
  }

  async findByCategory(category: string): Promise<Product[]> {
    return this.productsRepository.find({
      where: { category },
      relations: ['user'],
      order: { createdAt: 'DESC' }
    });
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    
    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
  }
}
