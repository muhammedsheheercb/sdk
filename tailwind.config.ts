// /* eslint-disable @typescript-eslint/no-require-imports */
// import { type Config } from "tailwindcss";
// import { fontFamily } from "tailwindcss/defaultTheme";

// export default {
//   darkMode: ["class"],
//   content: ["./src/**/*.tsx"],
//   theme: {
//     extend: {
//       fontFamily: {
//         birthstone: ["var(--font-birthstone)", ...fontFamily.sans],
//         inter: ["var(--font-inter)", ...fontFamily.sans],
//         open_sans: ["var(--font-open_sans)", ...fontFamily.sans],
//         lora: ["var(--font-lora)", ...fontFamily.sans],
//         sofia_sans: ["var(--sofia_sans)", ...fontFamily.sans],
//         nunitoSans: ["var(--nunitoSans)", ...fontFamily.sans],
//         neutra: ['"NeutraText"', "sans-serif"],
//       },
//       borderRadius: {
//         lg: "var(--radius)",
//         md: "calc(var(--radius) - 2px)",
//         sm: "calc(var(--radius) - 4px)",
//       },
//       backgroundImage: {
//         "button-bg": "url('/images/buttonbg.svg')",
//         "button-hover": "url('/images/buttonhover.svg')",
//         "button-bg-inverted": "url('/images/buttonInvertedBg.png')",
//         "button-bgB": "url('/images/buttonBlack.svg')",
//       },
//       colors: {
//         background: "hsl(var(--background))",
//         foreground: "hsl(var(--foreground))",
//         card: {
//           DEFAULT: "hsl(var(--card))",
//           foreground: "hsl(var(--card-foreground))",
//         },
//         popover: {
//           DEFAULT: "hsl(var(--popover))",
//           foreground: "hsl(var(--popover-foreground))",
//         },
//         primary: {
//           DEFAULT: "hsl(var(--primary))",
//           foreground: "hsl(var(--primary-foreground))",
//         },
//         secondary: {
//           DEFAULT: "hsl(var(--secondary))",
//           foreground: "hsl(var(--secondary-foreground))",
//         },
//         muted: {
//           DEFAULT: "hsl(var(--muted))",
//           foreground: "hsl(var(--muted-foreground))",
//         },
//         accent: {
//           DEFAULT: "hsl(var(--accent))",
//           foreground: "hsl(var(--accent-foreground))",
//         },
//         destructive: {
//           DEFAULT: "hsl(var(--destructive))",
//           foreground: "hsl(var(--destructive-foreground))",
//         },
//         border: "hsl(var(--border))",
//         input: "hsl(var(--input))",
//         ring: "hsl(var(--ring))",
//         chart: {
//           "1": "hsl(var(--chart-1))",
//           "2": "hsl(var(--chart-2))",
//           "3": "hsl(var(--chart-3))",
//           "4": "hsl(var(--chart-4))",
//           "5": "hsl(var(--chart-5))",
//         },
//         onlineOrder: {
//           background: "hsl(var(--online-order-background))",
//           foreground: "hsl(var(--online-order-foreground))",
//           placeholder: "hsl(var(--online-order-placeholder))",
//           activeCategory: {
//             bg: "hsl(var(--online-order-active-category-bg))",
//           },
//           primary: {
//             DEFAULT: "hsl(var(--online-order-primary))",
//             foreground: "hsl(var(--online-order-primary-foreground))",
//             border: "hsl(var(--online-order-primary-border))",
//             text: "hsl(var(--online-order-primary-text))",
//           },
//           secondary: {
//             DEFAULT: "hsl(var(--online-order-secondary))",
//             foreground: "hsl(var(--online-order-secondary-foreground))",
//             border: "hsl(var(--online-order-secondary-border))",
//             text: "hsl(var(--online-order-secondary-text))",
//           },
//           tertiary: {
//             border: "hsl(var(--online-order-tertiary-border))",
//           },
//           tile: {
//             background: "hsl(var(--online-order-tile-background))",
//             foreground: "hsl(var(--online-order-tile-foreground))",
//             border: "hsl(var(--online-order-tile-border))",
//             "border-secondary":
//               "hsl(var(--online-order-tile-border-secondary))",
//             description: {
//               foreground:
//                 "hsl(var(--online-order-tile-description-foreground))",
//             },
//           },
//         },
//       },
//     },
//   },
//   plugins: [require("tailwindcss-animate")],
// } satisfies Config;

/* eslint-disable @typescript-eslint/no-require-imports */
import { type Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.tsx"],
  theme: {
    extend: {
      fontFamily: {
        birthstone: ["var(--font-birthstone)", ...fontFamily.sans],
        inter: ["var(--font-inter)", ...fontFamily.sans],
        open_sans: ["var(--font-open_sans)", ...fontFamily.sans],
        playfair_display: ["var(--font-playfair_display)", ...fontFamily.sans],
        lora: ["var(--font-lora)", ...fontFamily.sans],
        sofia_sans: ["var(--sofia_sans)", ...fontFamily.sans],
        nunitoSans: ["var(--nunitoSans)", ...fontFamily.sans],
        neutra: ['"NeutraText"', "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        "button-bg": "url('/images/buttonbg.svg')",
        "button-hover": "url('/images/buttonhover.svg')",
        "button-bg-inverted": "url('/images/buttonInvertedBg.png')",
        "button-bgB": "url('/images/buttonBlack.svg')",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        menubackground: "hsl(var(--menubackground))",
        menuprimary: {
          DEFAULT: "hsl(var(--menuprimary))",
          foreground: "hsl(var(--menuprimaryforeground))",
        },
        menuforeground: "hsl(var(--menuforeground))",
        menusecondary: {
          DEFAULT: "hsl(var(--menusecondary))",
          foreground: "hsl(var(--menusecondaryforeground))",
        },
        buttonhover: "hsl(var(--buttonhover))",
        itembackground: "hsl(var(--itembackground))",
        itemdescription: "hsl(var(--itemdescription))",
        itembutton: "hsl(var(--itembutton))",
        buttondisabled: "hsl(var(--buttondisabled))",
        mobilebg: "hsl(var(--mobilebg))",
        menuwhite: "hsl(var(--menuwhite))",
        borderinput: "hsl(var(--borderinput))",
        tabbg: "hsl(var(--tabbg))",
        inputbg: "hsl(var(--inputbg))",
        placeholder: "hsl(var(--placeholder))",
        onlineOrder: {
          background: "hsl(var(--online-order-background))",
          foreground: "hsl(var(--online-order-foreground))",
          placeholder: "hsl(var(--online-order-placeholder))",
          activeCategory: {
            bg: "hsl(var(--online-order-active-category-bg))",
          },
          primary: {
            DEFAULT: "hsl(var(--online-order-primary))",
            foreground: "hsl(var(--online-order-primary-foreground))",
            border: "hsl(var(--online-order-primary-border))",
            text: "hsl(var(--online-order-primary-text))",
          },
          secondary: {
            DEFAULT: "hsl(var(--online-order-secondary))",
            foreground: "hsl(var(--online-order-secondary-foreground))",
            border: "hsl(var(--online-order-secondary-border))",
            text: "hsl(var(--online-order-secondary-text))",
          },
          tertiary: {
            border: "hsl(var(--online-order-tertiary-border))",
          },
          tile: {
            background: "hsl(var(--online-order-tile-background))",
            foreground: "hsl(var(--online-order-tile-foreground))",
            border: "hsl(var(--online-order-tile-border))",
            "border-secondary":
              "hsl(var(--online-order-tile-border-secondary))",
            description: {
              foreground:
                "hsl(var(--online-order-tile-description-foreground))",
            },
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
