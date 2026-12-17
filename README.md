# App de next

---

## Instalar taiwind 3

1° parte (descargamos las dependencias necesarias)

```bash
pnpm add -D tailwindcss@3 postcss autoprefixer
```

2° parte (inicializamos el archivo de tailwind)

```bash
pnpm exec tailwindcss init -p
```

## Instalar better-auth

1° descargar la dependencia better-auth
(Better-Auth)[https://better-auth.com/docs/installation]

```bash
pnpm add better-auth
```

2° app/lib/auth.ts (asi tendria el archivo basico)

```ts
import { betterAuth } from "better-auth";
export const auth = betterAuth({
  //...
});
```

## Instalar Prisma 6 y configurarlo

1° Descargar la dependencia

```bash
pnpm add -D prisma@6
```

2° Descargar la dependencia de prisma con el cliente

```bash
pnpm add @prisma/client@6
```

3° Sirve para inicializar prisma en un proyecto que todavia no tiene prisma configurado

```bash
pnpm prisma init
```

## Base de datos/ conexion / Neon Tech

(Neon tech)[http://www.neon.com)]

1° Logueo cuenta, y coloco la opcion que dice _Connection String_ nos genera una cadena como esta:

```sql
postgresql://neondb_owner:npg_Purmx8XcN4hF@ep-frosty-tooth-aytfhvyg-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

2° Ahora tengo que generar un prisma, esto aparte de generar sirve tambien para actualizar

```bash
pnpm prisma generate
```

O tenes esta opcion que better-auth genera un prisma por nosotros:

```bash
pnpm dlx auth@latest generate
```

3° Better Auth genere los modelos/tablas necesarios para Prisma

```bash
pnpm dlx auth@latest generate
```

4° Subir a neon tech modifca directamente

```bash
pnpm prisma db push
```

ESTE COMANDO SIRVE PARA GENERAR MIGRACIONES OSEA CAMBIOS DE LOS SCHEMAS

```bash
pnpm prisma migrate dev --name nombre-del-cambio
```

CON ESTE COMANDO ELIMINAMOS LA MIGRACIONES DE LA BASE DE DATOS DE NEON TECH

```bash
pnpm prisma migrate reset
```

## Modelos y relaciones

```prisma
model Post {
  id String @id @default(uuid())
  createdAt DateTime @default(now())
  updatedAt DateTime @default(now())

  userId String   // Siempre declaro la foreign key en este caso userId
  user User @relation(fields: [userId], references: [id], onDelete: Cascade) // Un usuario contiene un post

  title String
  content String

  @@map("Posts")
}

model User {
  id String @id
  name String
  email String @unique
  emailVerified String
  image String?
  createdAt DateTime
  updatedAt DateTime
  sessions Session[]
  accounts Account[]
  posts Post[]   // Un usuario tiene muchos posts

  @@map("users")
}

```

5° configurar prisma en app/lib/prisma.ts

```ts
import { PrismaClient } from "@/app/generated/prisma/client";
const globalForPrisma = global as unknown as { prisma: PrismaClient };
export const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

6° Mejoraramos el archivo auth.ts conectandolo a posgreql

```ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
});
```

7° creamos el enrutador el handler para signIn y SingUp : app/api/auth/[...all]/route.ts

```ts
import { auth } from "@/app/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
```

8° Creamos el cliente
Estp va a ser : app/lib/auth-client.ts

```ts
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL, //ejemplo: http://localhost:3000
});
```

## Autenticacion

En app/lib/auth.ts

```ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    // Con esto habilitamos correos electronicos
    enabled: true,
  },
  socialProviders: {
    github: {
      // github
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      prompt: "select_account",
    },
    google: {
      // google
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      prompt: "select_account",
    },
  },
  plugins: [nextCookies()],
});
```

## Register

Aca solamente va a estar la funcion del register utilizando zod y un form comun y corriente:

```tsx
import { authClient } from "@/app/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const [loading, setLoading] = useState(false); // El loading va en el boton submit en el disable
const router = useRouter();

// La funcion onSubmit va en el formulario (form)
const onSubmit: SubmitHandler<FormValuesRegister> = async (data) => {
  setLoading(true);

  try {
    //Usamos signin cuando es login, signup cuando es registro (authClient.sighUp.email)
    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
        callbackURL: "/",
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onResponse: () => {
          setLoading(false);
        },
        onSuccess: () => {
          router.push("/");
        },
        onError: (error) => {
          console.log(error.error.message);
        },
      },
    );
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
```

## Autenticacion con google y github

descargar react-icons:

```bash
pnpm add react-icons
```

Aca va a estar nada mas que la funciones:

```tsx
import { FaGithub, FaGoogle } from "react-icons/fa";
import { authClient } from "@/app/lib/auth-client";

const signinWithGithub = async () => {
  //Este boton se coloca en un onClick de boton de github creado
  await authClient.signIn.social({
    provider: "github",
    callbackURL: "/",
  });
};

const signinWithGoogle = async () => {
  //Este boton se coloca en un onClick de boton de google creado
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/",
  });
};
```

## Mostrar session del usuario

```tsx
import { headers } from "next/headers";
import { auth } from "./lib/auth";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return <p className="text-red-700">Unathourized</p>;
  }

  return (
    <div>
      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
    </div>
  );
}
```

## Cerrar session

En este cerrar session lo hice en un componente aparte usando "use client"

```tsx
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

const router = useRouter();

//Este metodo se usa en un boton con OnClick
const handleSignOut = async () => {
  try {
    await authClient.signOut({
      fetchOptions: {
        onError: (err) => {
          console.log(err.error.message);
        },
        onSuccess: () => {
          router.push("/auth/login");
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
};
```

## cerrar session (use server)

```tsx
"use server";

import { headers } from "next/headers";
import { auth } from "../lib/auth";

export const SignOut = async () => {
  await auth.api.signOut({
    headers: await headers(),
  });
};
```

## Configuracion : cambiar el tipo de clave primaria de la base de datos

En auth.ts vamos agregar esto:

```ts
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      prompt: "select_account",
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      prompt: "select_account",
    },
  },
  advanced: {
    // Esto agregamos
    database: {
      generateId: false,
    },
  },
  plugins: [nextCookies()],
});
```

-En el schema.prisma tenemos que agregar a cada id lo sigueinte @default(uuid())
ejemplo: posts, user, session, account, verification

-Luego de eso generamos nuevamente la migracion

## cambiar el algoritmo de hash de contraseñas

```bash
pnpm add @node-rs/argon2
```

En next.config configuramos esto:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@node-rs/argon2"],
};

export default nextConfig;
```

Y creamos un archivo app/lib/argon2.ts

```ts
import { hash, verify, type Options } from "@node-rs/argon2";

const opts: Options = {
  memoryCost: 19456,
  timeCost: 2,
  outputLen: 32,
  parallelism: 1,
};

export const hashPassword = async (password: string) => {
  const result = await hash(password, opts);
  return result;
};

export const verifyPassword = async (data: {
  password: string;
  hash: string;
}) => {
  const { password, hash } = data;
  const result = await verify(hash, password, opts);
  return result;
};
```

-Volvemos a auth.ts en la parte de emailsandPassword solo agregamos lo de la configuracion de argon

```ts
import { hashPassword, verifyPassword } from "@/app/lib/argon2";


  emailAndPassword: {
    enabled: true,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
  },
```

## Server actions : Como registrarse o loguearse mediante server actions

app/actions/register.ts

```ts
"use server";
import { FormValuesRegister } from "@/app/schemas/formRegister";
import { auth } from "../lib/auth";
import { redirect } from "next/navigation";

export const register = async (data: FormValuesRegister) => {
  try {
    await auth.api.signUpEmail({
      //Esto si fuera login cambia a signinEmail
      body: { name: data.name, email: data.email, password: data.password },
    });
  } catch (error) {
    console.error(error);
    return { error: "Ups! Algo salió mal registrándose" };
  }
  redirect("/"); //Con esto lo redireccionamos al inicio
};
```

Como quedaria el FormRegister el metodo

```tsx
import { register } from "@/app/actions/register";

const onSubmit: SubmitHandler<FormValuesRegister> = async (data) => {
  setLoading(true);

  try {
    await register(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
```

## Mostrar la session desde el cliente

En app/lib/auth.client.ts

```ts
import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export const { useSession } = authClient;
```

Y luego creo en un componente la session del cliente

```tsx
import { useSession } from "@/app/lib/auth-client";
import { Button } from "@/app/components/index";
import Link from "next/link";

export const ObtenerSessionCliente = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <Button className="opacity-50">Get started </Button>;
  }

  const href = session ? "/profile" : "/auth/login";

  return (
    <div>
      <Button>
        <Link href={href}>Get Started</Link>
      </Button>

      {session && <p>Bienvenida, {session.user.name}</p>}
    </div>
  );
};
```

## Middleware

El archivo se tiene que llamar proxy.ts y tiene que ir a la raiz principal del proyecto

Estoy loguado: No puede ir a /auth/register y a /auth/login
No estoy loguado: No puede ir a /profile

```ts
import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ["/profile"];

export function proxy(req: NextRequest) {
  const { nextUrl } = req;

  const sessionCookie = getSessionCookie(req);

  const isLoggedIn = !!sessionCookie;
  const isOnProtectedRoute = protectedRoutes.includes(nextUrl.pathname);
  const isAuthRoute = nextUrl.pathname.startsWith("/auth");

  if (isOnProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/profile", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile", "/auth/:path*"],
};
```

## Roles de usuario

En schema.prisma

```prisma
enum UserRole {
  USER
  ADMIN
}
```

Y en el modelo user agrego: role UserRole @default(USER)
Y luego migramos el contenido

AÑADIR EL TIPO roles lo agreamos abajo de socialProviders o advanced
En lib/auth.ts

```ts
user: {
    additionalFields: {
      role: {
        type: ["ADMIN", "USER"],
        input: false,
      },
    },
  }
```

INFERENCIA ADICIONAL DEL TIPO DE USERS
En lib/auth-client.ts

```ts
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "@/app/lib/auth";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { useSession } = authClient;
```

Ejemplo de uso a los roles: con el componente de ObtenerSessionCliente

```tsx
import { useSession } from "@/app/lib/auth-client";

const { data: session, isPending } = useSession();

{
  session && (
    <p className="flex items-center gap-2">
      <span
        data-role={session.user.role}
        className="size-4 rounded-full animate-pulse data-[role=USER]:bg-blue-600 data-[role=ADMIN]:bg-red-500"
      ></span>
      Bienvenida, {session.user.name}
    </p>
  );
}
```

## validacion para el admin

```tsx
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReturnButton } from "@/app/components/index";

const session = await auth.api.getSession({
  headers: await headers(),
});

if (!session) redirect("/auth/login");
if (session.user.role !== "ADMIN") {
  return (
    <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
      <div className="space-y-8">
        <ReturnButton href="/profile" label="profile" />

        <h1 className="text-3xl font-bold">Admin dashboard</h1>

        <p className="p-2 rounded-md text-lg bg-red-700 text-white font-bold">
          FORBIDDEN
        </p>
      </div>
    </div>
  );
}
```

## auth-guard para detectar el rol

```tsx
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";

//Esta funcion comprueba que el usuario este autenticado
export const requireAuth = async () => {
  const session = auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  return session;
};

//Esta funcion comprueba que sea admin
export const requireAdmin = async () => {
  const session = await requireAuth();

  if (session?.user.role === "ADMIN") {
    redirect("/unathourized");
  }
  return session;
};
```

## Proteger una pagina cuando el role es admin

Por ejemplo: admin/dashboard/users/page.tsx

```tsx
import { requireAdmin } from "@/app/lib/auth-guard";

//Hacemos la funcion ejemplo mostrar los usuarios
const Users = async () => {
const session = await requireAdmin();

  if(session?.user.role !== "ADMIN"){
    redirect("/pagina-no-autorizada")
  }

  const users = await prisma.user.findMany({
    orderBy: {
      name: "asc",
    },
  });
```

## Obtener todos los usuarios

```tsx
const users = await prisma.user.findMany({
  // esto tiene que ser mapeado en una tabla o cualquier estructura
  orderBy: {
    name: "asc",
  },
});
```

## Eliminar un usuario (actions)

```tsx
"use server";

import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { prisma } from "../lib/prisma";
import { redirect } from "next/navigation";

export const DeleteUserFunction = async ({ userId }: { userId: string }) => {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unathourized ");

  if (session.user.role !== "ADMIN" || session.user.id === userId) {
    throw new Error("FORBIDDEN");
  }

  try {
    await prisma.user.delete({
      where: {
        id: userId,
        role: "USER",
      },
    });

    if (session.user.id === userId) {
      await auth.api.signOut({
        headers: headersList,
      });
      redirect("/auth/login");
    }
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Internal server error" };
  }
};
```

## Eliminar usuario funcion en client component

```tsx
const handleDeleteUser = async () => {
  setIsPending(true);
  try {
    const result = await DeleteUserFunction({
      userId,
    });

    if (result?.error) {
      console.log(result.error);
      router.refresh();
      return;
    }

    console.log("Usuario eliminado");
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
    }
  } finally {
    setIsPending(false);
  }
};
```

## Cambiar role de admin a user | user a admin

```tsx
"use server";

import { headers } from "next/headers";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

interface PropsAdmin {
  userId: string;
  role: "USER" | "ADMIN";
}

export const ChangeToAdmin = async ({ userId, role }: PropsAdmin) => {
  const headerList = await headers();

  const session = await auth.api.getSession({
    headers: headerList,
  });

  if (!session) {
    throw new Error("No autorizado");
  }

  if (session.user.role !== "ADMIN") {
    throw new Error("Solo el admin puede cambiar el rol");
  }

  //No permitimos que el admin pueda cambiar su propio rol
  if (session.user.id === userId) {
    throw new Error("El admin no puede cambiar su propio rol");
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        role,
      },
    });

    return {
      success: true,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }

    return {
      error: "Se cayo el servidor",
    };
  }
};
```

## Actualizar roles client component

```tsx
interface ChangeUserRoleProps {
  userId: string;
  currentRole: "USER" | "ADMIN";
}

export const SelectChangeRole = ({
  userId,
  currentRole,
}: ChangeUserRoleProps) => {
  const [pending, setPending] = useState(false);
  const [role, setRole] = useState(currentRole);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const changeToRole = async (newRole: "USER" | "ADMIN") => {
    if (newRole === role) return;

    const previousRole = role;

    setRole(newRole);
    setPending(true);
    setError(null);

    try {
      const result = await ChangeToAdmin({
        userId,
        role: newRole,
      });

      if (result.error) {
        setRole(previousRole);
        setError(result.error);
        return;
      }

      router.refresh();
    } catch (error) {
      setRole(previousRole);
      setError(error instanceof Error ? error.message : "Error interno");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <select
        value={role}
        disabled={pending}
        onChange={(event) =>
          changeToRole(event.target.value as "USER" | "ADMIN")
        }
        className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 outline-none transition focus:border-gray-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
      </select>

      {pending && <span className="text-xs text-gray-500">Guardando...</span>}

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
```

## Mostrar boton cuando el rol es usuario en fronteal

```tsx
{
  user.role === "ADMIN" ? (
    <DeleteUserPlaceholder /> // Boton comun
  ) : (
    <DeleteUser userId={user.id} /> // boton admin
  );
}
```

## Cambiar foto de perfil del usuario (Usando Uploathing)

```bash
pnpm install uploadthing @uploadthing/react
```

PARTE 1
Api/uploadthing/core.ts

```tsx
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

const auth = (req: Request) => ({ id: "fakeId" }); // Fake auth function

export const ourFileRouter = {
  imageUploader: f({
    image: {
      /**
       * @see https://docs.uploadthing.com/file-routes#route-config
       */
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    .middleware(async ({ req }) => {
      const user = await auth(req);

      if (!user) throw new UploadThingError("Unauthorized");

      return { userId: user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload complete for userId:", metadata.userId);

      console.log("file url", file.ufsUrl);

      return { uploadedBy: metadata.userId };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
```

api/uploadthing/route.ts

```tsx
import { createRouteHandler } from "uploadthing/next";

import { ourFileRouter } from "./core";

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
```

PARTE 2
lib/uploadthing.ts

```tsx
import {
  generateUploadButton,
  generateUploadDropzone,
} from "@uploadthing/react";

import type { OurFileRouter } from "@/app/api/uploadthing/core";

export const UploadButton = generateUploadButton<OurFileRouter>();
export const UploadDropzone = generateUploadDropzone<OurFileRouter>();
```

PARTE 3
components/ImageUpload.tsx

```tsx
"use client";
import { UploadButton } from "@/app/lib/uploadthing";
import Image from "next/image";

interface ImageUploadProps {
  onChange: (url: string) => void;
  value?: string;
}

export const ImageUpload = ({ onChange, value }: ImageUploadProps) => {
  return (
    <>
      <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          console.log("Files: ", res);
          const url = res[0]?.url;

          if (url) {
            onChange(url);
          }
        }}
        onUploadError={(error: Error) => {
          alert(`ERROR! ${error.message}`);
        }}
      />

      {value ? (
        <div>
          <Image src={value} alt="Mi imagen jeje" width={400} height={200} />
        </div>
      ) : null}
    </>
  );
};
```

Componente en un form
-En el form necesitamos watch, setValue

```tsx
<ImageUpload
  value={watch("image")}
  onChange={(url) => setValue("image", url)}
/>
```

# Actualizar foto de perfil

updateProfile.ts (actions)

```tsx
"use server";

import { requireAuth } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { redirect } from "next/navigation";

interface DataProps {
  username: string;
  image: string;
}

export const updateProfileUser = async ({ username, image }: DataProps) => {
  const user = await requireAuth();

  const userId = user.session.userId;

  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: username,
        image,
      },
    });

    console.log("USUARIO ACTUALIZADO:", updatedUser);
  } catch (error) {
    console.error("ERROR ACTUALIZANDO PERFIL:", error);
    throw error;
  }

  redirect("/profile");
};
```

-En el client component

```tsx
//use form
const [loading, setLoading] = useState(false);
const {
  control,
  watch,
  setValue,
  handleSubmit,
  formState: { errors },
} = useForm<FormValuesUploadthing>({
  resolver: zodResolver(schemaFormUpload),
  mode: "onBlur",
  defaultValues: {
    username: "",
    image: "",
  },
});

//funcionalidad de form
const onSubmit: SubmitHandler<FormValuesUploadthing> = async (data) => {
  setLoading(true);

  try {
    await updateProfileUser(data);
    console.log(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

//COmponente de imagen
<ImageUpload
  value={watch("image")}
  onChange={(url) => setValue("image", url)}
/>;
```

# Crud de Categoria

## Crear una categoria (Server actions)

Con name, color de categoria, icon

```tsx
"use server";
import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { redirect } from "next/navigation";

interface propsCategory {
  name: string;
  color: string;
  icon: string;
}

export const CreateCategory = async ({ name, color, icon }: propsCategory) => {
  await requireAdmin();

  const cleanName = name.trim();

  if (!cleanName) {
    return { error: "El nombre de la categoria es obligatorio" };
  }

  try {
    const existingCategory = await prisma.category.findFirst({
      where: { name: cleanName, categoryColor: color, categoryIcon: icon },
    });

    if (existingCategory) {
      return { error: "Ya existe una categoria con este nombre" };
    }

    await prisma.category.create({
      data: {
        name: cleanName,
        categoryColor: color,
        categoryIcon: icon,
      },
    });

    redirect("/admin/categories");
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
```

## Mostrar todas las categorias

```tsx
const Categories = async () => {
  await requireAdmin();
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return categories;
};
```

## Eliminar una categoria

```tsx
"use server";

import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth-guard";

interface categoryProps {
  categoryId: string;
}

export const deleteCategory = async ({ categoryId }: categoryProps) => {
  await requireAdmin();

  if (!categoryId) {
    return { error: "El id de la categoria es obligatorio" };
  }

  try {
    await prisma.category.delete({
      where: {
        id: categoryId,
      },
    });

    return { success: true };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
```

## Actualizar una categoria

funcionalidad desde el server para consumir
con color, name, icon

```tsx
"use server";

import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

interface UpdateCategoryProps {
  categoryId: string;
  name: string;
  icon: string;
  color: string;
}

export const UpdateCateogory = async ({
  categoryId,
  name,
  icon,
  color,
}: UpdateCategoryProps) => {
  await requireAdmin();

  const cleanName = name.trim();

  if (!cleanName) {
    return { error: "El nombre de la categoría es obligatorio." };
  }

  try {
    // 1. Verificamos que exista la categoría
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return { error: "La categoría no existe." };
    }

    // 2. Verificamos que no exista OTRA categoría con el mismo nombre
    const existingCategory = await prisma.category.findFirst({
      where: {
        name: cleanName,
        NOT: { id: categoryId },
      },
    });

    if (existingCategory) {
      return { error: "Ya existe otra categoría con este nombre." };
    }

    // 3. Actualizamos en Prisma incluyendo color e icono
    await prisma.category.update({
      where: { id: categoryId },
      data: {
        name: cleanName,
        categoryColor: color,
        categoryIcon: icon,
      },
    });

    // 4. Limpiamos la caché de la tabla de categorías
    revalidatePath("/admin/categories");

    return { success: true };
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    return { error: "Ocurrió un error al actualizar la categoría." };
  }
};
```

-Luego donde tenemos el map vamos a crear un link para que nos lleve al formulario con el id exacto

```tsx
<td className="px-6 py-4 text-right">
  <Link
    href={`/admin/categories/${category.id}`}
    className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors mr-3"
  >
    Editar
  </Link>
</td>
```

-Luego tengo que crear una ruta [id] dinamica en : admin/categories/[id].page.tsx

```tsx
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth-guard";
import { EditCategoryForm } from "@/app/components/index";
import { notFound } from "next/navigation";

interface props {
  params: Promise<{ id: string }>;
}

const EditCategoryPage = async ({ params }: props) => {
  await requireAdmin();

  const { id } = await params;

  const category = await prisma.category.findUnique({
    where: {
      id: id,
    },
  });

  if (!category) {
    notFound();
  }

  return <EditCategoryForm category={category} />;
};

export default EditCategoryPage;
```

Y luego ponemos el form

```tsx
interface EditCategoryFormProps {
  category: {
    id: string;
    name: string;
  };
}

export const EditCategoryForm = ({ category }: EditCategoryFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValuesCategories>({
    resolver: zodResolver(schemaCategories),
    mode: "onBlur",
    defaultValues: {
      name: category.name,
    },
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit: SubmitHandler<FormValuesCategories> = async (data) => {
    setLoading(true);
    try {
      await UpdateCateogory({
        categoryId: category.id,
        name: data.name,
      });
      router.refresh();
      router.push("/admin/categories");
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    } finally {
      setLoading(false);
    }
  };
```

## Crear un post

Creamos un post

```tsx
"use server";

import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/app/lib/auth-guard";

interface Posts {
  title: string;
  content: string;
  category: string;
  image: string;
}

export const CreatePost = async ({
  title,
  content,
  category,
  image,
}: Posts) => {
  try {
    const session = await requireAuth();

    // Obtengo el id del usuario
    const userId = session.user.id;
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent || !category) {
      return { error: "El titulo, contenido y categoria son obligatorios" };
    }

    const newPost = await prisma.post.create({
      data: {
        title: cleanTitle,
        content: cleanContent,
        categoryId: category,
        image,
        userId,
      },
    });

    revalidatePath("/posts/misPost");

    return { success: true, data: newPost };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
    }
  }
};
```

## Mostrar solo un post del mismo usuario logueado

```tsx
const session = await requireAuth();
const userId = session.session.userId;
const posts = await prisma.post.findMany({
  where: {
    userId: userId,
  },
  include: {
    category: {
      select: {
        name: true,
      },
    },
    user: {
      select: {
        name: true,
      },
    },
  },
});

//Y pasas el posts a un componente use server
```

## ACTUALIZAR SI EL POST ES DESTACADO O NO

Server action

```ts
"use server";
import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

interface FeaturedProps {
  postId: string;
  currentStatus: boolean;
}

export const ToggleFeaturedAction = async ({
  postId,
  currentStatus,
}: FeaturedProps) => {
  try {
    await requireAdmin();

    const updatedPost = await prisma.post.updateMany({
      where: {
        id: postId,
      },
      data: {
        isFeatured: currentStatus,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/posts");

    return { success: true, isFeatured: updatedPost };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
```

Componente de checkbox

```tsx
"use client";

import { ToggleFeaturedAction } from "@/app/actions/post/changeFeatured";
import { Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, useEffect } from "react";

interface ChangeFeaturedProps {
  postId: string;
  currentStatus?: boolean;
}

export const ChangeFeatured = ({
  postId,
  currentStatus = false,
}: ChangeFeaturedProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isChecked, setIsChecked] = useState<boolean>(currentStatus);

  // 💡 Sincroniza el estado si las props del servidor cambian tras un router.refresh()
  useEffect(() => {
    setIsChecked(currentStatus);
  }, [currentStatus]);

  const handleToggle = async () => {
    const nextState = !isChecked;
    setIsChecked(nextState); // Cambio optimista inmediato

    startTransition(async () => {
      try {
        await ToggleFeaturedAction({
          postId,
          currentStatus: nextState,
        });

        router.refresh();
      } catch (error) {
        setIsChecked(!nextState); // Revertimos si hay error de red
        if (error instanceof Error) {
          console.log(error.message);
        }
      }
    });
  };

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor={`featured-${postId}`}
        className={`relative inline-flex items-center justify-between px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-all select-none ${
          isChecked
            ? "bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20"
            : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
        } ${isPending ? "opacity-70 cursor-wait" : ""}`}
      >
        {/* Checkbox oculto nativo con estado booleano garantizado */}
        <input
          id={`featured-${postId}`}
          type="checkbox"
          checked={isChecked}
          onChange={handleToggle}
          disabled={isPending}
          className="sr-only"
        />

        <div className="flex items-center gap-1.5">
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
          ) : (
            <Star
              className={`w-3.5 h-3.5 transition-transform ${
                isChecked
                  ? "fill-amber-500 text-amber-500 scale-110"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
          )}

          <span>{isChecked ? "Destacado" : "Destacar"}</span>
        </div>
      </label>
    </div>
  );
};
```

Y AL MAP LE PASAMOS EL post.isFeatured (que por defecto seria falso)

## Filtrar mostrar todos los posts destacados

```tsx
const featured = await prisma.post.findMany({
  where: {
    isFeatured: true,
  },
  include: {
    user: {
      select: {
        name: true,
      },
    },
    category: {
      select: {
        name: true,
      },
    },
  },
});
```

---
