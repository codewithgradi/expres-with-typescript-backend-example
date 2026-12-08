// src/index.ts
import express from "express";

// src/modules/contacts/contacts.routes.ts
import { Router } from "express";

// src/lib/prisma.ts
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// generated/prisma/client.ts
import "process";
import * as path from "path";
import { fileURLToPath } from "url";
import "@prisma/client/runtime/client";

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "sqlite",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "sqlite"\n}\n\nmodel User {\n  id              Int       @id @default(autoincrement())\n  email           String    @unique\n  name            String\n  password        String\n  contacts        Contact[]\n  lastLoggedOutAt DateTime?\n}\n\nmodel Contact {\n  id        Int     @id @default(autoincrement())\n  firstName String\n  lastName  String\n  email     String\n  phone     String?\n  address   String?\n  user      User?   @relation(fields: [userId], references: [id], onDelete: Cascade)\n  userId    Int\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"email","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"contacts","kind":"object","type":"Contact","relationName":"ContactToUser"},{"name":"lastLoggedOutAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Contact":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"firstName","kind":"scalar","type":"String"},{"name":"lastName","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"address","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"ContactToUser"},{"name":"userId","kind":"scalar","type":"Int"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","user","contacts","_count","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_avg","_sum","_min","_max","User.groupBy","User.aggregate","Contact.findUnique","Contact.findUniqueOrThrow","Contact.findFirst","Contact.findFirstOrThrow","Contact.findMany","Contact.createOne","Contact.createMany","Contact.createManyAndReturn","Contact.updateOne","Contact.updateMany","Contact.updateManyAndReturn","Contact.upsertOne","Contact.deleteOne","Contact.deleteMany","Contact.groupBy","Contact.aggregate","AND","OR","NOT","id","firstName","lastName","email","phone","address","userId","equals","in","notIn","lt","lte","gt","gte","contains","startsWith","endsWith","not","name","password","lastLoggedOutAt","every","some","none","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "dhYgCQQAAEwAIC4AAEgAMC8AAAcAEDAAAEgAMDECAAAAATQBAAAAAUMBAEoAIUQBAEoAIUVAAEsAIQEAAAABACALAwAATwAgLgAATQAwLwAAAwAQMAAATQAwMQIASQAhMgEASgAhMwEASgAhNAEASgAhNQEATgAhNgEATgAhNwIASQAhAwMAAHAAIDUAAFAAIDYAAFAAIAsDAABPACAuAABNADAvAAADABAwAABNADAxAgAAAAEyAQBKACEzAQBKACE0AQBKACE1AQBOACE2AQBOACE3AgBJACEDAAAAAwAgAQAABAAwAgAABQAgCQQAAEwAIC4AAEgAMC8AAAcAEDAAAEgAMDECAEkAITQBAEoAIUMBAEoAIUQBAEoAIUVAAEsAIQEAAAAHACABAAAAAwAgAQAAAAEAIAIEAABvACBFAABQACADAAAABwAgAQAACwAwAgAAAQAgAwAAAAcAIAEAAAsAMAIAAAEAIAMAAAAHACABAAALADACAAABACAGBAAAbgAgMQIAAAABNAEAAAABQwEAAAABRAEAAAABRUAAAAABAQsAAA8AIAUxAgAAAAE0AQAAAAFDAQAAAAFEAQAAAAFFQAAAAAEBCwAAEQAwAQsAABEAMAYEAABhACAxAgBYACE0AQBWACFDAQBWACFEAQBWACFFQABgACECAAAAAQAgCwAAFAAgBTECAFgAITQBAFYAIUMBAFYAIUQBAFYAIUVAAGAAIQIAAAAHACALAAAWACACAAAABwAgCwAAFgAgAwAAAAEAIBIAAA8AIBMAABQAIAEAAAABACABAAAABwAgBgUAAFsAIBgAAFwAIBkAAF8AIBoAAF4AIBsAAF0AIEUAAFAAIAguAABEADAvAAAdABAwAABEADAxAgA5ACE0AQA6ACFDAQA6ACFEAQA6ACFFQABFACEDAAAABwAgAQAAHAAwFwAAHQAgAwAAAAcAIAEAAAsAMAIAAAEAIAEAAAAFACABAAAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACADAAAAAwAgAQAABAAwAgAABQAgCAMAAFoAIDECAAAAATIBAAAAATMBAAAAATQBAAAAATUBAAAAATYBAAAAATcCAAAAAQELAAAlACAHMQIAAAABMgEAAAABMwEAAAABNAEAAAABNQEAAAABNgEAAAABNwIAAAABAQsAACcAMAELAAAnADABAAAABwAgCAMAAFkAIDECAFgAITIBAFYAITMBAFYAITQBAFYAITUBAFcAITYBAFcAITcCAFgAIQIAAAAFACALAAArACAHMQIAWAAhMgEAVgAhMwEAVgAhNAEAVgAhNQEAVwAhNgEAVwAhNwIAWAAhAgAAAAMAIAsAAC0AIAIAAAADACALAAAtACABAAAABwAgAwAAAAUAIBIAACUAIBMAACsAIAEAAAAFACABAAAAAwAgBwUAAFEAIBgAAFIAIBkAAFUAIBoAAFQAIBsAAFMAIDUAAFAAIDYAAFAAIAouAAA4ADAvAAA1ABAwAAA4ADAxAgA5ACEyAQA6ACEzAQA6ACE0AQA6ACE1AQA7ACE2AQA7ACE3AgA5ACEDAAAAAwAgAQAANAAwFwAANQAgAwAAAAMAIAEAAAQAMAIAAAUAIAouAAA4ADAvAAA1ABAwAAA4ADAxAgA5ACEyAQA6ACEzAQA6ACE0AQA6ACE1AQA7ACE2AQA7ACE3AgA5ACENBQAAQAAgGAAAQwAgGQAAQAAgGgAAQAAgGwAAQAAgOAIAAAABOQIAAAAEOgIAAAAEOwIAAAABPAIAAAABPQIAAAABPgIAAAABQgIAQgAhDgUAAEAAIBoAAEEAIBsAAEEAIDgBAAAAATkBAAAABDoBAAAABDsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAAAAAUABAAAAAUEBAAAAAUIBAD8AIQ4FAAA9ACAaAAA-ACAbAAA-ACA4AQAAAAE5AQAAAAU6AQAAAAU7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQA8ACEOBQAAPQAgGgAAPgAgGwAAPgAgOAEAAAABOQEAAAAFOgEAAAAFOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABQAEAAAABQQEAAAABQgEAPAAhCDgCAAAAATkCAAAABToCAAAABTsCAAAAATwCAAAAAT0CAAAAAT4CAAAAAUICAD0AIQs4AQAAAAE5AQAAAAU6AQAAAAU7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQA-ACEOBQAAQAAgGgAAQQAgGwAAQQAgOAEAAAABOQEAAAAEOgEAAAAEOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABQAEAAAABQQEAAAABQgEAPwAhCDgCAAAAATkCAAAABDoCAAAABDsCAAAAATwCAAAAAT0CAAAAAT4CAAAAAUICAEAAIQs4AQAAAAE5AQAAAAQ6AQAAAAQ7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQBBACENBQAAQAAgGAAAQwAgGQAAQAAgGgAAQAAgGwAAQAAgOAIAAAABOQIAAAAEOgIAAAAEOwIAAAABPAIAAAABPQIAAAABPgIAAAABQgIAQgAhCDgIAAAAATkIAAAABDoIAAAABDsIAAAAATwIAAAAAT0IAAAAAT4IAAAAAUIIAEMAIQguAABEADAvAAAdABAwAABEADAxAgA5ACE0AQA6ACFDAQA6ACFEAQA6ACFFQABFACELBQAAPQAgGgAARwAgGwAARwAgOEAAAAABOUAAAAAFOkAAAAAFO0AAAAABPEAAAAABPUAAAAABPkAAAAABQkAARgAhCwUAAD0AIBoAAEcAIBsAAEcAIDhAAAAAATlAAAAABTpAAAAABTtAAAAAATxAAAAAAT1AAAAAAT5AAAAAAUJAAEYAIQg4QAAAAAE5QAAAAAU6QAAAAAU7QAAAAAE8QAAAAAE9QAAAAAE-QAAAAAFCQABHACEJBAAATAAgLgAASAAwLwAABwAQMAAASAAwMQIASQAhNAEASgAhQwEASgAhRAEASgAhRUAASwAhCDgCAAAAATkCAAAABDoCAAAABDsCAAAAATwCAAAAAT0CAAAAAT4CAAAAAUICAEAAIQs4AQAAAAE5AQAAAAQ6AQAAAAQ7AQAAAAE8AQAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAAQAAAAFBAQAAAAFCAQBBACEIOEAAAAABOUAAAAAFOkAAAAAFO0AAAAABPEAAAAABPUAAAAABPkAAAAABQkAARwAhA0YAAAMAIEcAAAMAIEgAAAMAIAsDAABPACAuAABNADAvAAADABAwAABNADAxAgBJACEyAQBKACEzAQBKACE0AQBKACE1AQBOACE2AQBOACE3AgBJACELOAEAAAABOQEAAAAFOgEAAAAFOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAAAABQAEAAAABQQEAAAABQgEAPgAhCwQAAEwAIC4AAEgAMC8AAAcAEDAAAEgAMDECAEkAITQBAEoAIUMBAEoAIUQBAEoAIUVAAEsAIUkAAAcAIEoAAAcAIAAAAAAAAAFOAQAAAAEBTgEAAAABBU4CAAAAAVQCAAAAAVUCAAAAAVYCAAAAAVcCAAAAAQcSAAByACATAAB1ACBLAABzACBMAAB0ACBPAAAHACBQAAAHACBRAAABACADEgAAcgAgSwAAcwAgUQAAAQAgAAAAAAABTkAAAAABCxIAAGIAMBMAAGcAMEsAAGMAMEwAAGQAME0AAGUAIE4AAGYAME8AAGYAMFAAAGYAMFEAAGYAMFIAAGgAMFMAAGkAMAYxAgAAAAEyAQAAAAEzAQAAAAE0AQAAAAE1AQAAAAE2AQAAAAECAAAABQAgEgAAbQAgAwAAAAUAIBIAAG0AIBMAAGwAIAELAABxADALAwAATwAgLgAATQAwLwAAAwAQMAAATQAwMQIAAAABMgEASgAhMwEASgAhNAEASgAhNQEATgAhNgEATgAhNwIASQAhAgAAAAUAIAsAAGwAIAIAAABqACALAABrACAKLgAAaQAwLwAAagAQMAAAaQAwMQIASQAhMgEASgAhMwEASgAhNAEASgAhNQEATgAhNgEATgAhNwIASQAhCi4AAGkAMC8AAGoAEDAAAGkAMDECAEkAITIBAEoAITMBAEoAITQBAEoAITUBAE4AITYBAE4AITcCAEkAIQYxAgBYACEyAQBWACEzAQBWACE0AQBWACE1AQBXACE2AQBXACEGMQIAWAAhMgEAVgAhMwEAVgAhNAEAVgAhNQEAVwAhNgEAVwAhBjECAAAAATIBAAAAATMBAAAAATQBAAAAATUBAAAAATYBAAAAAQQSAABiADBLAABjADBNAABlACBRAABmADAAAgQAAG8AIEUAAFAAIAYxAgAAAAEyAQAAAAEzAQAAAAE0AQAAAAE1AQAAAAE2AQAAAAEFMQIAAAABNAEAAAABQwEAAAABRAEAAAABRUAAAAABAgAAAAEAIBIAAHIAIAMAAAAHACASAAByACATAAB2ACAHAAAABwAgCwAAdgAgMQIAWAAhNAEAVgAhQwEAVgAhRAEAVgAhRUAAYAAhBTECAFgAITQBAFYAIUMBAFYAIUQBAFYAIUVAAGAAIQIEBgIFAAMBAwgBAQQJAAAAAAUFAAgYAAkZAAoaAAsbAAwAAAAAAAUFAAgYAAkZAAoaAAsbAAwBAyoBAQMwAQUFABEYABIZABMaABQbABUAAAAAAAUFABEYABIZABMaABQbABUGAgEHCgEIDAEJDQEKDgEMEAENEgQOEwUPFQEQFwQRGAYUGQEVGgEWGwQcHgcdHw0eIAIfIQIgIgIhIwIiJAIjJgIkKAQlKQ4mLAInLgQoLw8pMQIqMgIrMwQsNhAtNxY"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new PrismaBetterSqlite3({ url: connectionString });
var prisma = new PrismaClient({ adapter });

// src/modules/contacts/contacts.service.ts
var ContactsService = class {
  async list(userId, pagination) {
    return this.getpaginatedConatcts({ userId }, pagination);
  }
  async search(userId, options) {
    const { term, ...page } = options;
    return this.getpaginatedConatcts(
      {
        userId,
        OR: [
          { firstName: { contains: term } },
          { lastName: { contains: term } },
          { email: { contains: term } },
          { phone: { contains: term } },
          { address: { contains: term } }
        ]
      },
      page
    );
  }
  async getpaginatedConatcts(where, pagination) {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;
    const [items, total] = await prisma.$transaction([
      prisma.contact.findMany({
        where,
        orderBy: { id: "desc" },
        skip,
        take: limit
      }),
      prisma.contact.count({
        where
      })
    ]);
    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }
  async get(id, userId) {
    return prisma.contact.findFirst({
      where: { id, userId }
    });
  }
  async create(data, userId) {
    return await prisma.contact.create({
      data: {
        ...data,
        phone: data.phone ?? null,
        address: data.address ?? null,
        userId
      }
    });
  }
  async update(id, data, userId) {
    const updtedData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value != void 0)
    );
    const existingContact = await this.get(id, userId);
    if (!existingContact) return null;
    return prisma.contact.update({
      where: { id, userId },
      data: updtedData
    });
  }
  async delete(id, userId) {
    const existingContact = await this.get(id, userId);
    if (!existingContact) return null;
    return prisma.contact.delete({
      where: { id, userId }
    });
  }
};
var contacts_service_default = new ContactsService();

// src/modules/contacts/contacts.schema.ts
import * as z from "zod";
var createContactSchema = z.object({
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  email: z.email("Invalid email address"),
  phone: z.string().optional(),
  address: z.string().optional()
});
var contactsPaginatedSchemae = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(10).default(10)
});
var contactsSearchSchema = contactsPaginatedSchemae.extend({
  term: z.string().trim().min(1, "search term is required")
});
var updateContactSchema = createContactSchema.partial();

// src/shared/errors/custom-errors.ts
var AppError = class extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
  statusCode;
};
var NotFoundError = class extends AppError {
  constructor(message = "Resource not found") {
    super(message, 404);
  }
};
var BadReuest = class extends AppError {
  constructor(message = "Bad Request") {
    super(message, 400);
  }
};
var Unauthorized = class extends AppError {
  constructor(message = "Unauthorised") {
    super(message, 401);
  }
};

// src/modules/contacts/contacts.controller.ts
var ContactController = class {
  constructor(contactService) {
    this.contactService = contactService;
  }
  contactService;
  async search(req, res) {
    const data = contactsSearchSchema.parse(req.query);
    const result = await this.contactService.search(req.user.id, data);
    return res.status(200).json({
      success: true,
      data: result.items,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages
      }
    });
  }
  async list(req, res) {
    const data = contactsPaginatedSchemae.parse(req.query);
    const result = await this.contactService.list(req.user.id, data);
    return res.status(200).json({
      success: true,
      data: result.items,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages
      }
    });
  }
  async get(req, res) {
    const { id } = req.params;
    const contactId = Number(id);
    if (isNaN(contactId)) {
      throw new BadReuest("Invalid contact id");
    }
    const contact = await this.contactService.get(contactId, req.user.id);
    if (!contact) throw new NotFoundError("Contact was not found");
    return res.status(200).json({ success: true, data: contact });
  }
  async create(req, res) {
    const data = createContactSchema.parse(req.body);
    const contact = await this.contactService.create(data, req.user.id);
    return res.status(201).json({ success: true, data: contact });
  }
  async update(req, res) {
    const { id } = req.params;
    const contactId = Number(id);
    if (isNaN(contactId)) {
      throw new BadReuest("invalid contact id");
    }
    const data = updateContactSchema.parse(req.body);
    const contact = await this.contactService.update(
      contactId,
      data,
      req.user.id
    );
    if (!contact) throw new NotFoundError("contact not found");
    return res.status(200).json({ success: true, data: contact });
  }
  async delete(req, res) {
    const { id } = req.params;
    const contactId = Number(id);
    if (isNaN(contactId)) {
      throw new BadReuest("invalid contact id");
    }
    const result = await this.contactService.delete(contactId, req.user.id);
    if (!result) throw new BadReuest("failed to delete");
    return res.status(204).send();
  }
};
var contacts_controller_default = new ContactController(contacts_service_default);

// src/shared/utils/jwt.ts
import jwt from "jsonwebtoken";
var JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is required");
}
var AUTH_TOKEN_TTL = "7d";
var generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: AUTH_TOKEN_TTL });
};
var verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

// src/modules/auth/auth.service.ts
import bcrypt from "bcrypt";
var AuthService = class {
  async findUserByEmail(email3) {
    return prisma.user.findUnique({
      where: { email: email3 }
    });
  }
  async register(data) {
    const { name, email: email3, password } = data;
    const existing = await this.findUserByEmail(email3);
    if (existing) throw new BadReuest("user with this email already exists");
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email: email3, password: hashedPassword },
      select: { id: true, name: true, email: true }
    });
    const token = generateToken(user.id);
    return { user, token };
  }
  async login(data) {
    const { email: email3, password } = data;
    const user = await this.findUserByEmail(email3);
    if (!user) throw new Unauthorized("invalid email or password");
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Unauthorized("invalid email or password");
    const token = generateToken(user.id);
    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token
    };
  }
  async getUser(id, select = { id: true, name: true, email: true }) {
    return prisma.user.findUnique({
      where: { id },
      select
    });
  }
  async deleteUser(id) {
    return prisma.user.delete({
      where: { id }
    });
  }
  async logout(id) {
    return prisma.user.update({
      where: { id },
      data: { lastLoggedOutAt: /* @__PURE__ */ new Date() }
    });
  }
};
var auth_service_default = new AuthService();

// src/modules/auth/auth.middleware.ts
var getBearerToken = (authHeader) => {
  if (!authHeader) return;
  const [schema, token] = authHeader.trim().split(/\s+/);
  if (schema !== "Bearer" || !token) return;
  return token;
};
var authenticate = async (req, res, next) => {
  const token = getBearerToken(req.headers.authorization);
  if (!token) throw new Unauthorized("Access denied: please login");
  try {
    const { userId, iat } = verifyToken(token);
    const user = await auth_service_default.getUser(userId, {
      id: true,
      name: true,
      email: true,
      lastLoggedOutAt: true
    });
    if (!user) throw new Unauthorized("invalid token");
    if (user.lastLoggedOutAt && iat < Math.round(user.lastLoggedOutAt.getTime() / 1e3))
      throw new Unauthorized("Unauthorized");
    req.user = { id: user.id, name: user.name, email: user.email };
    next();
  } catch (error) {
    throw new Unauthorized("invalid token");
  }
};

// src/modules/contacts/contacts.routes.ts
var router = Router();
router.use(authenticate);
router.get("/", (req, res) => {
  return contacts_controller_default.list(req, res);
});
router.get("/search", (req, res) => {
  return contacts_controller_default.search(req, res);
});
router.get("/:id", (req, res) => {
  return contacts_controller_default.get(req, res);
});
router.post("/", (req, res) => {
  return contacts_controller_default.create(req, res);
});
router.patch("/:id", (req, res) => {
  return contacts_controller_default.update(req, res);
});
router.delete("/:id", (req, res) => {
  return contacts_controller_default.delete(req, res);
});
var contacts_routes_default = router;

// src/modules/auth/auth.routes.ts
import { Router as Router2 } from "express";

// src/modules/auth/auth.schemas.ts
import * as z2 from "zod";
var registerScheama = z2.object({
  name: z2.string().min(1, "Name is required"),
  email: z2.email("Invalid email address"),
  password: z2.string().min(8, "password must be at leatst 8 chararcters")
});
var loginSchema = z2.object({
  email: z2.email("Invalid email address"),
  password: z2.string().min(1, "Password is required")
});

// src/modules/auth/auth.controller.ts
var AuthController = class {
  constructor(authService) {
    this.authService = authService;
  }
  authService;
  async me(req, res) {
    return res.status(200).json({ success: true, data: req.user });
  }
  async logOut(req, res) {
    await this.authService.logout(req.user.id);
    return res.status(200).json({ success: true });
  }
  async destroy(req, res) {
    await this.authService.deleteUser(req.user.id);
    return res.status(204).send();
  }
  async register(req, res) {
    const data = registerScheama.parse(req.body);
    const { user, token } = await this.authService.register(data);
    return res.status(201).json({ success: true, data: { user, token } });
  }
  async login(req, res) {
    const data = loginSchema.parse(req.body);
    const { user, token } = await this.authService.login(data);
    return res.status(200).json({ success: true, data: { user, token } });
  }
};
var auth_controller_default = new AuthController(auth_service_default);

// src/modules/auth/auth.routes.ts
var router2 = Router2();
router2.post(
  "/register",
  (req, res) => auth_controller_default.register(req, res)
);
router2.post(
  "/login",
  (req, res) => auth_controller_default.login(req, res)
);
router2.get(
  "/me",
  authenticate,
  (req, res) => auth_controller_default.me(req, res)
);
router2.post(
  "/logout",
  authenticate,
  (req, res) => auth_controller_default.logOut(req, res)
);
router2.delete(
  "/destroy",
  authenticate,
  (req, res) => auth_controller_default.destroy(req, res)
);
var auth_routes_default = router2;

// src/shared/middleware/error-handler.ts
import { ZodError } from "zod";
var errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }
  console.error("unhandled error", err);
  return res.status(500).json({ success: false, message: "internal server error" });
};

// src/index.ts
var app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ success: true, message: "OK" });
});
app.use("/api/auth", auth_routes_default);
app.use("/api/contacts", contacts_routes_default);
app.use((req, res, next) => {
  next(
    new NotFoundError(`Route ${req.route} ${req.originalUrl} was not found`)
  );
});
app.use(errorHandler);
var PORT = process.env.PORT || 5e3;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
