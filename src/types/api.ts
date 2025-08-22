// Аутентификация
export interface AuthResponse {
    access_token: string;
    refresh_token: string;
    access_expired_at: number;
    refresh_expired_at: number;
  }
  
  export interface AuthRequest {
    email: string;
    password: string;
  }
  
  // Авторы
  export interface Author {
    id: number;
    name: string;
    lastName: string;
    secondName: string;
    shortDescription?: string;
    description?: string;
    avatar?: {
      id: number;
      name: string;
      url: string;
    };
    updatedAt: string;
    createdAt: string;
  }
  
  // Посты
  export interface Post {
    id: number;
    title: string;
    code: string;
    authorName: string;
    previewPicture?: {
      id: number;
      name: string;
      url: string;
    };
    tagNames: string[];
    updatedAt: string;
    createdAt: string;
  }
  
  // Теги
  export interface Tag {
    id: number;
    name: string;
    code: string;
    sort: number;
    updatedAt: string;
    createdAt: string;
  }
  
  // Ошибки валидации
  export interface ValidationError {
    field: string;
    message: string;
  }
  
  // API ответы
  export interface ApiError {
    name: string;
    message: string;
    code: number;
    status: number;
    type: string;
  }
