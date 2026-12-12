// src/config/db.ts
import dotenv from "dotenv";
import { Sequelize } from "sequelize";
dotenv.config();
var DATABASE = process.env.DB_NAME;
var USER = process.env.DB_USER;
var PASSWORD = process.env.DB_PASS;
var sequelize = new Sequelize(
  // Settings.db_dilect,
  // Settings.db_name,
  // Settings.db_user,
  // Settings.db_password,
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false
  }
);

// src/model/user.model.ts
import { DataTypes, Model } from "sequelize";
var User = class extends Model {
  id;
  name;
  email;
  phone;
  password;
  createdAt;
  updatedAt;
};
User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: DataTypes.STRING(12),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  },
  {
    sequelize,
    // connection
    tableName: "users",
    // DB table name
    modelName: "User",
    // Sequelize model name
    timestamps: true
  }
);

// src/model/product.model.ts
import { DataTypes as DataTypes3, Model as Model3 } from "sequelize";

// src/model/category.model.ts
import { DataTypes as DataTypes2, Model as Model2 } from "sequelize";
var Category = class extends Model2 {
  id;
  catName;
  catDesc;
  catSlug;
  createdAt;
  updatedAt;
};
Category.init(
  {
    id: {
      type: DataTypes2.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    catName: {
      type: DataTypes2.STRING(200),
      allowNull: false
    },
    catDesc: {
      type: DataTypes2.TEXT,
      allowNull: true
    },
    catSlug: {
      type: DataTypes2.STRING(100),
      allowNull: false,
      unique: true
    },
    createdAt: {
      type: DataTypes2.DATE,
      allowNull: false,
      defaultValue: DataTypes2.NOW
    },
    updatedAt: {
      type: DataTypes2.DATE,
      allowNull: false,
      defaultValue: DataTypes2.NOW
    }
  },
  {
    sequelize,
    tableName: "categories",
    modelName: "Category",
    timestamps: true
  }
);

// src/model/product.model.ts
var Product = class extends Model3 {
  id;
  productName;
  productPrice;
  description;
  sku;
  cat_id;
  productUnit;
  productStock;
  productStatus;
  productRating;
  productImage;
  createdAt;
  updatedAt;
};
Product.init(
  {
    id: {
      type: DataTypes3.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    productName: {
      type: DataTypes3.STRING(200),
      allowNull: false
    },
    productPrice: {
      type: DataTypes3.DECIMAL(10, 2),
      allowNull: false
    },
    description: {
      type: DataTypes3.TEXT,
      allowNull: true
    },
    sku: {
      type: DataTypes3.STRING(100),
      allowNull: true,
      unique: true
    },
    cat_id: {
      type: DataTypes3.INTEGER.UNSIGNED,
      allowNull: false
    },
    productUnit: {
      type: DataTypes3.STRING(50),
      allowNull: false,
      defaultValue: "pcs"
    },
    productStock: {
      type: DataTypes3.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    productStatus: {
      //type: DataTypes.INTEGER,
      type: DataTypes3.STRING(20),
      allowNull: true,
      //defaultValue: 1, // 1 for active, 0 for inactive
      defaultValue: "active"
    },
    productRating: {
      type: DataTypes3.DECIMAL(3, 2),
      validate: { min: 0, max: 5 },
      allowNull: true,
      defaultValue: 0
    },
    productImage: {
      type: DataTypes3.STRING(500),
      allowNull: true
    },
    createdAt: {
      type: DataTypes3.DATE,
      allowNull: false,
      defaultValue: DataTypes3.NOW
    },
    updatedAt: {
      type: DataTypes3.DATE,
      allowNull: false,
      defaultValue: DataTypes3.NOW
    }
  },
  {
    sequelize,
    tableName: "product",
    modelName: "Product",
    timestamps: true
  }
);
Product.belongsTo(Category, { foreignKey: "cat_id", targetKey: "id" });
Category.hasMany(Product, { foreignKey: "cat_id", sourceKey: "id" });

// src/model/cart.model.ts
import { Model as Model4, DataTypes as DataTypes4 } from "sequelize";
var Cart = class extends Model4 {
  id;
  userId;
  productId;
  quantity;
  createdAt;
  updatedAt;
  product;
  // Include product details in cart response
};
Cart.init(
  {
    id: {
      type: DataTypes4.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes4.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: User,
        key: "id"
      }
    },
    productId: {
      type: DataTypes4.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Product,
        key: "id"
      }
    },
    quantity: {
      type: DataTypes4.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    createdAt: {
      type: DataTypes4.DATE,
      allowNull: false,
      defaultValue: DataTypes4.NOW
    },
    updatedAt: {
      type: DataTypes4.DATE,
      allowNull: false,
      defaultValue: DataTypes4.NOW
    }
  },
  {
    sequelize,
    tableName: "carts",
    modelName: "cart",
    timestamps: true,
    indexes: [
      {
        fields: ["userId"]
      },
      {
        fields: ["productId"]
      },
      {
        fields: ["userId", "productId"],
        unique: true
      }
    ]
  }
);
Cart.belongsTo(User, { foreignKey: "userId", as: "user" });
Cart.belongsTo(Product, { foreignKey: "productId", as: "product" });

// src/model/order.model.ts
import { DataTypes as DataTypes6, Model as Model6 } from "sequelize";

// src/model/orderdeatils.model.ts
import { DataTypes as DataTypes5, Model as Model5 } from "sequelize";
var OrderDetails = class extends Model5 {
  id;
  orderId;
  productId;
  quantity;
  unitPrice;
  totalPrice;
  productName;
  productSku;
  createdAt;
  updatedAt;
};
OrderDetails.init(
  {
    id: {
      type: DataTypes5.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    orderId: {
      type: DataTypes5.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: "orders",
        key: "id"
      }
    },
    productId: {
      type: DataTypes5.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: "product",
        key: "id"
      }
    },
    quantity: {
      type: DataTypes5.INTEGER.UNSIGNED,
      allowNull: false
    },
    unitPrice: {
      type: DataTypes5.DECIMAL(10, 2),
      allowNull: false
    },
    totalPrice: {
      type: DataTypes5.DECIMAL(10, 2),
      allowNull: false
    },
    productName: {
      type: DataTypes5.STRING(200),
      allowNull: false
    },
    productSku: {
      type: DataTypes5.STRING(100),
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "order_details",
    timestamps: true
  }
);
OrderDetails.belongsTo(Product, { foreignKey: "productId", as: "product" });

// src/model/order.model.ts
var Order = class extends Model6 {
  id;
  userId;
  orderNumber;
  totalAmount;
  totalItems;
  totalDiscount;
  status;
  shippingAddress;
  city;
  state;
  zipCode;
  country;
  phoneNumber;
  paymentMethod;
  paymentStatus;
  notes;
  createdAt;
  updatedAt;
};
Order.init(
  {
    id: {
      type: DataTypes6.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes6.INTEGER.UNSIGNED,
      allowNull: false
    },
    orderNumber: {
      type: DataTypes6.STRING(50),
      allowNull: false,
      unique: true
    },
    totalAmount: {
      type: DataTypes6.DECIMAL(10, 2),
      allowNull: false
    },
    totalItems: {
      type: DataTypes6.INTEGER.UNSIGNED,
      allowNull: false
    },
    totalDiscount: {
      type: DataTypes6.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes6.ENUM("pending", "confirmed", "shipped", "delivered", "cancelled"),
      allowNull: false,
      defaultValue: "pending"
    },
    shippingAddress: {
      type: DataTypes6.STRING(255),
      allowNull: false
    },
    city: {
      type: DataTypes6.STRING(100),
      allowNull: false
    },
    state: {
      type: DataTypes6.STRING(100),
      allowNull: false
    },
    zipCode: {
      type: DataTypes6.STRING(20),
      allowNull: false
    },
    country: {
      type: DataTypes6.STRING(100),
      allowNull: false
    },
    phoneNumber: {
      type: DataTypes6.STRING(20),
      allowNull: false
    },
    paymentMethod: {
      type: DataTypes6.STRING(50),
      allowNull: false
    },
    paymentStatus: {
      type: DataTypes6.ENUM("pending", "completed", "failed", "refunded"),
      allowNull: false,
      defaultValue: "pending"
    },
    notes: {
      type: DataTypes6.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: "orders",
    timestamps: true
  }
);
Order.belongsTo(User, { foreignKey: "userId", as: "user", targetKey: "id" });
Order.hasMany(OrderDetails, { foreignKey: "orderId", as: "orderDetails", sourceKey: "id" });

// src/model/payment.model.ts
import { DataTypes as DataTypes7, Model as Model7 } from "sequelize";
var Payment = class extends Model7 {
  id;
  orderId;
  provider;
  providerOrderId;
  providerPaymentId;
  amount;
  currency;
  status;
  signature;
  createdAt;
  updatedAt;
};
Payment.init(
  {
    id: {
      type: DataTypes7.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    orderId: {
      type: DataTypes7.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: "orders",
        key: "id"
      }
    },
    provider: {
      type: DataTypes7.STRING(30),
      allowNull: false,
      defaultValue: "razorpay"
    },
    providerOrderId: {
      type: DataTypes7.STRING(100),
      allowNull: false,
      unique: true
    },
    providerPaymentId: {
      type: DataTypes7.STRING(100),
      allowNull: true,
      unique: true
    },
    amount: {
      type: DataTypes7.DECIMAL(10, 2),
      allowNull: false
    },
    currency: {
      type: DataTypes7.STRING(3),
      allowNull: false,
      defaultValue: "INR"
    },
    status: {
      type: DataTypes7.ENUM(
        "created",
        "authorized",
        "captured",
        "failed",
        "refunded"
      ),
      allowNull: false,
      defaultValue: "created"
    },
    signature: {
      type: DataTypes7.STRING(255),
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: "payments",
    timestamps: true
  }
);
Payment.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order"
});
Order.hasMany(Payment, {
  foreignKey: "orderId",
  as: "payments"
});

// src/index.ts
import process2 from "process";
var PORT = process2.env.PORT;
async function testDB() {
  try {
    await sequelize.authenticate();
    console.log("\u2705 Database connection successful!");
    const alter = process2.env.NODE_ENV === "production" ? false : true;
    await sequelize.sync({ alter: false });
    console.log("\u2705 Models synced");
  } catch (error) {
    console.error("\u274C Unable to connect to the database:", error);
  }
}
testDB();
//# sourceMappingURL=index.js.map