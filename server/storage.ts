import { type User, type InsertUser, type BlogPost, type InsertBlogPost, type ContactSubmission, type InsertContactSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: number): Promise<BlogPost | undefined>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: number, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: number): Promise<boolean>;
  
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<number, BlogPost>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private nextBlogPostId: number = 1;
  private nextContactId: number = 1;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.contactSubmissions = new Map();
    
    // Initialize with sample blog posts
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const samplePosts: BlogPost[] = [
      {
        id: 1,
        title: "10 Local SEO Strategies That Actually Work in 2024",
        excerpt: "Discover the most effective local SEO tactics that are driving results for businesses this year.",
        content: "Local SEO has evolved significantly in 2024. Search engines are placing more emphasis on local relevance, user experience, and authentic business signals. Here are the strategies that are actually working:\n\n1. **Google Business Profile Optimization**: Your Google Business Profile is your digital storefront. Ensure all information is accurate, complete, and regularly updated. Add high-quality photos, respond to reviews promptly, and post regular updates about your business.\n\n2. **Local Content Marketing**: Create content that speaks directly to your local audience. Write about local events, partner with local businesses, and address location-specific pain points your customers face.\n\n3. **Citation Consistency**: Ensure your business name, address, and phone number (NAP) are consistent across all online directories and platforms. Inconsistent information confuses search engines and potential customers.\n\n4. **Review Management**: Actively encourage satisfied customers to leave reviews and respond professionally to all feedback. Reviews are a crucial ranking factor and influence customer decisions.\n\n5. **Local Link Building**: Build relationships with local organizations, chambers of commerce, and complementary businesses to earn high-quality local backlinks.",
        featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["SEO", "Local Marketing", "Digital Strategy"],
        status: "published",
        metaDescription: "Learn the top local SEO strategies that are driving real results for businesses in 2024.",
        date: "2024-01-15",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        title: "The Future of Website Design: Trends to Watch",
        excerpt: "Stay ahead of the curve with these emerging web design trends that will shape the digital landscape.",
        content: "Website design is constantly evolving, driven by new technologies, changing user behaviors, and innovative creative approaches. These trends will define the next era of web experiences:\n\n**1. AI-Powered Personalization**: Websites will increasingly use AI to deliver personalized experiences based on user behavior, preferences, and past interactions. This includes dynamic content, personalized product recommendations, and adaptive interfaces.\n\n**2. Voice User Interfaces**: With the rise of voice assistants, websites are incorporating voice navigation and voice search capabilities to provide hands-free browsing experiences.\n\n**3. Sustainable Web Design**: Environmental consciousness is driving the adoption of green web design practices, including optimized code, efficient hosting, and minimal resource usage.\n\n**4. Advanced Micro-Interactions**: Subtle animations and interactions that provide feedback and guide users through their journey are becoming more sophisticated and purposeful.\n\n**5. 3D Elements and Immersive Experiences**: WebGL and CSS advances are enabling more websites to incorporate 3D elements, creating immersive experiences without compromising performance.",
        featuredImage: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Web Design", "Trends", "UX/UI"],
        status: "published",
        metaDescription: "Explore the latest website design trends that will define the future of digital experiences.",
        date: "2024-01-10",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        title: "How to Measure ROI from Your Digital Marketing Efforts",
        excerpt: "Learn practical methods to track and measure the return on investment from your digital marketing campaigns.",
        content: "Measuring ROI in digital marketing can be complex, but it's essential for making informed decisions and optimizing your marketing spend. Here's how to do it effectively:\n\n**Understanding Digital Marketing ROI**: ROI measures the profitability of your marketing investments. The basic formula is: (Revenue - Cost) / Cost × 100 = ROI%\n\n**Key Metrics to Track**:\n- **Customer Acquisition Cost (CAC)**: How much it costs to acquire a new customer\n- **Lifetime Value (LTV)**: The total revenue a customer generates over their relationship with your business\n- **Conversion Rate**: The percentage of visitors who complete desired actions\n- **Attribution Models**: Understanding which touchpoints contribute to conversions\n\n**Tools for Measurement**:\n- Google Analytics 4 for comprehensive website tracking\n- UTM parameters for campaign tracking\n- CRM systems for customer journey tracking\n- Marketing automation platforms for lead nurturing metrics\n\n**Best Practices**:\n1. Set clear, measurable goals before launching campaigns\n2. Use consistent tracking across all channels\n3. Consider both direct and indirect impact\n4. Regular reporting and analysis\n5. A/B testing for optimization",
        featuredImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["ROI", "Analytics", "Digital Marketing"],
        status: "published",
        metaDescription: "Learn how to effectively measure and optimize ROI from your digital marketing investments.",
        date: "2024-01-05",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    samplePosts.forEach(post => {
      this.blogPosts.set(post.id, post);
      this.nextBlogPostId = Math.max(this.nextBlogPostId, post.id + 1);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.status === "published")
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const id = this.nextBlogPostId++;
    const newPost: BlogPost = {
      ...post,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, newPost);
    return newPost;
  }

  async updateBlogPost(id: number, postUpdate: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const existingPost = this.blogPosts.get(id);
    if (!existingPost) return undefined;

    const updatedPost: BlogPost = {
      ...existingPost,
      ...postUpdate,
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, updatedPost);
    return updatedPost;
  }

  async deleteBlogPost(id: number): Promise<boolean> {
    return this.blogPosts.delete(id);
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort((a, b) => 
      new Date(b.date!).getTime() - new Date(a.date!).getTime()
    );
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.nextContactId++;
    const newSubmission: ContactSubmission = {
      ...submission,
      id,
      date: new Date(),
    };
    this.contactSubmissions.set(id, newSubmission);
    return newSubmission;
  }
}

export const storage = new MemStorage();
