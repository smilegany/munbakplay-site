{
  "theme": {
    "name": "Let's Do This - Sports Events Platform",
    "description": "A vibrant sports events platform with bright yellow branding and engaging visuals",
    "version": "1.0.0"
  },
  "colors": {
    "primary": {
      "yellow": "#FFFF00",
      "brightYellow": "#F7FF00",
      "yellowGreen": "#E8FF00"
    },
    "secondary": {
      "blue": "#0066FF",
      "darkBlue": "#003399",
      "lightBlue": "#66B3FF"
    },
    "neutral": {
      "white": "#FFFFFF",
      "lightGray": "#F5F5F5",
      "gray": "#CCCCCC",
      "darkGray": "#666666",
      "black": "#000000"
    },
    "accent": {
      "green": "#00CC66",
      "red": "#FF3333",
      "orange": "#FF6600"
    }
  },
  "typography": {
    "primary": {
      "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      "fontWeights": {
        "light": 300,
        "regular": 400,
        "medium": 500,
        "semibold": 600,
        "bold": 700,
        "extrabold": 800,
        "black": 900
      }
    },
    "heading": {
      "h1": {
        "fontSize": "3.5rem",
        "fontWeight": 900,
        "lineHeight": 1.1,
        "letterSpacing": "-0.02em"
      },
      "h2": {
        "fontSize": "2.5rem",
        "fontWeight": 800,
        "lineHeight": 1.2,
        "letterSpacing": "-0.01em"
      },
      "h3": {
        "fontSize": "1.875rem",
        "fontWeight": 700,
        "lineHeight": 1.3
      },
      "h4": {
        "fontSize": "1.5rem",
        "fontWeight": 600,
        "lineHeight": 1.4
      }
    },
    "body": {
      "large": {
        "fontSize": "1.125rem",
        "fontWeight": 400,
        "lineHeight": 1.6
      },
      "regular": {
        "fontSize": "1rem",
        "fontWeight": 400,
        "lineHeight": 1.5
      },
      "small": {
        "fontSize": "0.875rem",
        "fontWeight": 400,
        "lineHeight": 1.4
      }
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem",
    "4xl": "6rem",
    "5xl": "8rem"
  },
  "layout": {
    "maxWidth": {
      "sm": "640px",
      "md": "768px",
      "lg": "1024px",
      "xl": "1280px",
      "2xl": "1536px"
    },
    "breakpoints": {
      "mobile": "320px",
      "tablet": "768px",
      "desktop": "1024px",
      "wide": "1440px"
    },
    "grid": {
      "columns": 12,
      "gap": "1rem"
    }
  },
  "components": {
    "header": {
      "height": "80px",
      "backgroundColor": "#FFFF00",
      "borderBottom": "2px solid #E8FF00",
      "sticky": true,
      "zIndex": 1000
    },
    "navigation": {
      "backgroundColor": "transparent",
      "textColor": "#000000",
      "hoverColor": "#0066FF",
      "fontSize": "1rem",
      "fontWeight": 600
    },
    "heroSection": {
      "backgroundColor": "#FFFF00",
      "minHeight": "60vh",
      "textAlign": "center",
      "padding": "4rem 1rem"
    },
    "buttons": {
      "primary": {
        "backgroundColor": "#0066FF",
        "color": "#FFFFFF",
        "borderRadius": "6px",
        "padding": "12px 24px",
        "fontSize": "1rem",
        "fontWeight": 600,
        "border": "none",
        "cursor": "pointer",
        "transition": "all 0.2s ease",
        "hover": {
          "backgroundColor": "#003399",
          "transform": "translateY(-1px)"
        }
      },
      "secondary": {
        "backgroundColor": "transparent",
        "color": "#0066FF",
        "border": "2px solid #0066FF",
        "borderRadius": "6px",
        "padding": "10px 22px",
        "fontSize": "1rem",
        "fontWeight": 600,
        "cursor": "pointer",
        "transition": "all 0.2s ease",
        "hover": {
          "backgroundColor": "#0066FF",
          "color": "#FFFFFF"
        }
      }
    },
    "cards": {
      "default": {
        "backgroundColor": "#FFFFFF",
        "borderRadius": "12px",
        "boxShadow": "0 4px 12px rgba(0, 0, 0, 0.1)",
        "padding": "1.5rem",
        "transition": "all 0.3s ease",
        "hover": {
          "transform": "translateY(-4px)",
          "boxShadow": "0 8px 24px rgba(0, 0, 0, 0.15)"
        }
      },
      "eventCard": {
        "backgroundColor": "#FFFFFF",
        "borderRadius": "12px",
        "overflow": "hidden",
        "boxShadow": "0 4px 12px rgba(0, 0, 0, 0.1)",
        "transition": "all 0.3s ease",
        "hover": {
          "transform": "translateY(-4px)",
          "boxShadow": "0 8px 24px rgba(0, 0, 0, 0.15)"
        }
      }
    },
    "images": {
      "borderRadius": "8px",
      "objectFit": "cover",
      "transition": "all 0.3s ease"
    },
    "categoryCards": {
      "runningEvents": {
        "title": "Running Events",
        "backgroundColor": "linear-gradient(135deg, #FF6B6B, #FF8E8E)"
      },
      "cyclingEvents": {
        "title": "Cycling Events", 
        "backgroundColor": "linear-gradient(135deg, #4ECDC4, #44A08D)"
      },
      "trailRuns": {
        "title": "Trail Runs",
        "backgroundColor": "linear-gradient(135deg, #F7941E, #FFB347)"
      }
    }
  },
  "animations": {
    "hover": {
      "duration": "0.3s",
      "easing": "ease-in-out"
    },
    "fadeIn": {
      "duration": "0.6s",
      "easing": "ease-out"
    },
    "slideUp": {
      "duration": "0.5s",
      "easing": "ease-out",
      "transform": "translateY(20px)"
    }
  },
  "sections": {
    "hero": {
      "title": "Moments MAKE US",
      "subtitle": "Find your perfect sporting event and create unforgettable memories",
      "backgroundColor": "#FFFF00",
      "textColor": "#000000"
    },
    "categories": {
      "title": "Memories For Everyone",
      "backgroundColor": "#FFFFFF",
      "cards": [
        {
          "title": "Running Events",
          "image": "/images/running-events.jpg",
          "gradient": "linear-gradient(135deg, #FF6B6B, #FF8E8E)"
        },
        {
          "title": "Cycling Events", 
          "image": "/images/cycling-events.jpg",
          "gradient": "linear-gradient(135deg, #4ECDC4, #44A08D)"
        },
        {
          "title": "Trail Runs",
          "image": "/images/trail-runs.jpg", 
          "gradient": "linear-gradient(135deg, #F7941E, #FFB347)"
        }
      ]
    },
    "featuredEvents": {
      "title": "Most Popular",
      "subtitle": "Discover the hottest events everyone's talking about",
      "backgroundColor": "#F5F5F5"
    },
    "callToAction": {
      "title": "Here To Make You Feel Alive",
      "description": "Join us in creating moments that matter. Find your next adventure and connect with a community of like-minded people.",
      "buttonText": "Start your journey",
      "backgroundColor": "#FFFFFF"
    }
  },
  "pwa": {
    "manifest": {
      "name": "Let's Do This - Sports Events",
      "shortName": "Let's Do This",
      "description": "Find and join amazing sports events",
      "themeColor": "#FFFF00",
      "backgroundColor": "#FFFFFF",
      "display": "standalone",
      "orientation": "portrait-primary",
      "startUrl": "/",
      "scope": "/",
      "icons": [
        {
          "src": "/icons/icon-72x72.png",
          "sizes": "72x72",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-96x96.png", 
          "sizes": "96x96",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-128x128.png",
          "sizes": "128x128", 
          "type": "image/png"
        },
        {
          "src": "/icons/icon-144x144.png",
          "sizes": "144x144",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-152x152.png",
          "sizes": "152x152",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-192x192.png",
          "sizes": "192x192",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-384x384.png",
          "sizes": "384x384",
          "type": "image/png"
        },
        {
          "src": "/icons/icon-512x512.png",
          "sizes": "512x512",
          "type": "image/png"
        }
      ]
    },
    "serviceWorker": {
      "cachingStrategy": "NetworkFirst",
      "offlinePages": ["/", "/events", "/about"],
      "staticAssets": ["css", "js", "images", "fonts"]
    }
  },
  "accessibility": {
    "colorContrast": {
      "textOnYellow": "#000000",
      "textOnWhite": "#333333",
      "textOnBlue": "#FFFFFF"
    },
    "focusRing": {
      "color": "#0066FF",
      "width": "2px",
      "offset": "2px"
    },
    "fontSize": {
      "minimum": "16px",
      "scalable": true
    }
  },
  "responsive": {
    "mobile": {
      "headerHeight": "60px",
      "fontSize": "0.9rem",
      "padding": "1rem"
    },
    "tablet": {
      "headerHeight": "70px", 
      "fontSize": "1rem",
      "padding": "1.5rem"
    },
    "desktop": {
      "headerHeight": "80px",
      "fontSize": "1rem", 
      "padding": "2rem"
    }
  }
}