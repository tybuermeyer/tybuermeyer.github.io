/* ==========================================================================
   CONTENT — edit this file to change the site.
   Everything you see (text, projects, images, videos) lives here.
   You never need to touch app.js or styles.css to add or change work.

   IMAGES
   - Any `src` can be a full URL or a local path like "images/portugal-01.jpg".
   - Leave `src` as "" (empty) to show a grey placeholder box with a cross.
   - If an image fails to load, the placeholder appears automatically.
   - `w` and `h` are the photo's pixel size; they only set its shape in the grid.

   VIDEOS
   - `embed` is any iframe URL: YouTube  https://www.youtube.com/embed/VIDEO_ID
                                Vimeo    https://player.vimeo.com/video/VIDEO_ID
   - `ratio` is "16/9" for landscape or "9/16" for vertical (phone) video.
   - Leave `embed` as "" to show a placeholder.
   - Or use `file` for a video in this folder, like "assets/video/sacm/clip.mp4".
     Export it at 1080p first: GitHub refuses files over 100 MB.
   ========================================================================== */

// The original images are hosted on Adobe Portfolio's CDN. They load from there
// for now. Before the Adobe site is shut down, download them into /images and
// change the paths (see README.md).
// Videos currently play from Adobe's Creative Cloud player (same as the live site).
// They stop working if the Adobe account closes — re-upload to YouTube/Vimeo and
// paste that embed URL instead (see README.md).
const adobeVideo = (id) =>
  "https://www-ccv.adobe.io/v1/player/ccv/" + id + "/embed?bgcolor=%23000000&lazyLoading=true&api_key=BehancePro2View";

const CDN = "https://cdn.myportfolio.com/3a082a3f-87ed-416d-8d0b-ae7065d97b19/";

window.SITE = {
  // Browser tab title and the name (in the home page bio, and in the header of other pages).
  title: "Tyler Buermeyer",
  logo: "Ty Buermeyer",
  logoLinksTo: "index",           // the logo opens the combined home

  // Short bio at the top of the home page, one entry per line.
  // [words](project-id) makes a link to that page.
  bio: [
    "Videographer and Photographer capturing stories that inspire.",
    "Currently a videographer for [SACM](jmu-sacm-work) at James Madison University.",
    "Studying Media Arts and Design, graduating in 2028 at JMU."
  ],

  // The page shown at the bare address (no #). The original opens on Video.
  home: "index",               // the combined home: every project, videos first

  // Header links. "video" and "work" are filters on the home page
  // (click again to show everything).
  nav: [
    { label: "Video", to: "video" },
    { label: "Photo", to: "work" },
    { label: "About",        to: "about-me" },
    { label: "Contact",      to: "contact" }
  ],

  footer: "© 2026 Ty Buermeyer",

  /* ------------------------------------------------------------------------
     GALLERIES — the cover lists. Order of `projects` = order on the page.
     ------------------------------------------------------------------------ */
  galleries: {
    work: {
      title: "Photography",
      pageTitle: "Photo",
      heading: "Photo",         // the large title on the Photo page
      projects: ["copy-of-irelanddemark", "portugtal", "bus", "savannah-pt2"]
    },
    video: {
      title: "Videography",
      pageTitle: "Video",
      heading: "Video",         // the large title on the Video page
      projects: ["jmu-sacm-work", "palindrome", "videography", "irelanddemark"]
    }
  },

  /* ------------------------------------------------------------------------
     PROJECTS — one entry per project page. The key is its address (#/key).
     List `modules` in reading order and the page arranges itself:
       - the first text sits under the title;
       - a tall video or photo that comes next goes beside the title;
       - wide videos run edge to edge;
       - `still` is the picture shown until someone presses Play;
       - give a video a `post` if it was published, to show it as it looks in the feed;
       - give a video a `title` and `text` to present it as its own project;
       - `tiles` is a row of smaller videos for the rest of a body of work.
     `cover` is the picture on the gallery card (cropped to 4:3).
     ------------------------------------------------------------------------ */
  projects: {

    /* ---------- VIDEO ---------- */

    "jmu-sacm-work": {
      title: "JMU SACM",
      year: "2026",
      dates: "2026–Current",             // shown on the project page instead of the year
      // The list at the top of the page: the first three on the left, the rest on the right.
      tags: { title: "Videography & Marketing Work", items: [
        "Student Organization Night",
        "LGBTQ+ Heritage Month",
        "Homecoming Parade",
        "Native American and Indigenous Peoples Heritage Month",
        "Madison Cares Parents Instagram video",
        "Student Leadership De-Stress Fest radio ad",
        "Deep Dialogue Hispanic Heritage Month video"
      ] },
      gallery: "video",
      cover: CDN + "bc8bfd2a-7a74-470e-aef9-983bedb86efc_car_4x3.JPG?h=612f2923b9656b893de3bf3ea5002aa6",
      focus: "50% 88%",   // home page crop: a higher second number moves the photo up (less headroom)
      // FILLER: swap in Ty's own words about the job.
      description: "SACM is Student Affairs, Communications and Marketing at James Madison University. I make videos for the team that show student events, organizations and life on campus.",
      modules: [
        // Highlighted videos, in the order they appear. Each has its own title and text.
        { type: "video", title: "Student Organization Night", text:
          "This Project was a recap video for the Student Organization night that JMU has every year. This project was very difficult as it was all inside and had very poor lighting. It was also very hard to film subjects as there were constant crowds of people moving in front of the camera. This pushed me to get different higher up angles as well as different perspectives.",
          embed: adobeVideo("VnHKoL3bDYH"), still: "assets/video/VnHKoL3bDYH.jpg", ratio: "16/9", label: "Student Organization Night recap" },
        { type: "video", title: "Deep Dialogue Hispanic Heritage Month video", text:
          "This project was for the Center of Multicultural Centers and helped me learn a lot about creating an interesting video from a simple topic. This was a standard presentation about Hispanic culture with only around 10 people attending the event. Through this project I learned how to keep the viewer engaged with the video while also learning about what culture is.",
          embed: adobeVideo("NBaKEjob7Nt"), still: "assets/video/NBaKEjob7Nt.jpg", ratio: "9/16", label: "Deep Dialogue Hispanic Heritage Month video",
          // Posted to Instagram, so it is shown the way it looks in the feed.
          post: {
            avatar: "assets/social/jmu-deepimpact-jmucmss.png",
            accounts: ["jmu_deepimpact", "jmucmss"],
            caption: "Semester Recap: Hispanic Heritage Month",
            date: "December 8",
            url: ""                       // paste the link to the post here
          } },

        // The rest of the work, as small tiles. `file` is a video kept in this
        // folder (use `embed` for a link). FILLER: add a short text to each.
        { type: "tiles", title: "More SACM videos", items: [
          { title: "LGBTQ+ Heritage Month", text: "", file: "assets/video/sacm/lgbtq-heritage-month.mp4", still: "assets/video/sacm/lgbtq-heritage-month.jpg", ratio: "9/16" },
          { title: "Native American and Indigenous Peoples Heritage Month", text: "", file: "assets/video/sacm/native-american-heritage-month.mp4", still: "assets/video/sacm/native-american-heritage-month.jpg", ratio: "9/16" },
          { title: "Homecoming Parade", text: "", file: "assets/video/sacm/homecoming-parade.mp4", still: "assets/video/sacm/homecoming-parade.jpg", ratio: "9/16" }
        ]}
      ]
    },

    // Stills only while the film is being finished. To add it later, put
    // { type: "video", embed: "LINK", ratio: "16/9", label: "Palindrome" } first in `modules`.
    "palindrome": {
      title: "Palindrome",
      year: "2026",
      gallery: "video",
      cover: "images/palindrome/palindrome-01.jpg",
      homeStill: "images/palindrome/palindrome-home.jpg",   // home page only: the first still, moved down with extra sky above
      description: "A short film shot in New York City in the summer of 2026, with the director of photography being Ty Buermeyer. The short film was created in a 3-week program supported by James Madison University, led by an all-student crew with professional actors hired in New York City. The film is currently still being produced and will be out mid-2027.",
      modules: [
        { type: "grid", images: [
          { src: "images/palindrome/palindrome-01.jpg", w: 1999, h: 846, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-02.jpg", w: 1999, h: 846, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-03.jpg", w: 1999, h: 849, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-04.jpg", w: 1999, h: 845, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-05.jpg", w: 1999, h: 848, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-06.jpg", w: 1999, h: 849, alt: "Still from Palindrome" },
          { src: "images/palindrome/palindrome-07.jpg", w: 1999, h: 846, alt: "Still from Palindrome" }
        ]}
      ]
    },

    "videography": {
      title: "Portugal",
      year: "2025",
      gallery: "video",
      cover: "images/portugal/portugal-cover.jpg",
      focus: "top",   // which part of the still to keep when the home page crops it to 16:9
      description: "",
      modules: [
        { type: "text", text:
          "In my time in Portugal, I felt that the time had gone by too quickly. I wanted to create a short and quick version of my experience there through a fast-paced edit. This video is one of the first of many where I have put some time and effort into the sound design of the video. I took a step outside of my comfort zone in order to create something new." },
        { type: "video", embed: adobeVideo("3DxX9fngKcg"), still: "assets/video/3DxX9fngKcg.jpg", ratio: "16/9", label: "Portugal — short edit" },
        { type: "text", text:
          "This longer video of Portugal was made to highlight the time that I enjoyed in Portugal and to be able to share it with people who have never been. I wanted to capture the essence of Portugal through my eyes and be able to evoke meaning throughout my trip. It was also made for my family to enjoy looking back on the memories that we made throughout this trip." },
        { type: "video", embed: adobeVideo("Dj2wnS_jsKT"), still: "assets/video/Dj2wnS_jsKT.jpg", ratio: "16/9", label: "Portugal — long edit" }
      ]
    },

    "irelanddemark": {
      title: "Ireland/Denmark",
      year: "2025",
      gallery: "video",
      cover: CDN + "a9503430-e6f5-4c24-9963-3abc43b75734_car_4x3.jpg?h=ef9ca3f0875fe85b03646cb3f46ae1b5",
      description: "",
      modules: [
        { type: "text", text:
          "Traveling with my camera always makes me feel at home even in foreign countries. Filming video on these trips has helped me to analyze the life like aspects of these countries and has allowed me to connect with them. Being on the go with my family has helped to push me to quickly compose my shots while still gathering lots of footage." },
        { type: "video", embed: adobeVideo("SNZ8FJ47Ujp"), still: "assets/video/SNZ8FJ47Ujp.jpg", ratio: "16/9", label: "Ireland / Denmark travel film" }
      ]
    },

    /* ---------- PHOTO ---------- */

    "copy-of-irelanddemark": {
      title: "Ireland/Denmark",
      year: "2025",
      gallery: "work",
      cover: CDN + "e97909ce-7c79-470f-82ce-0f53f8f9484a_car_4x3.jpg?h=b591b1fa00cb1a2e6cad48f4aeb220f1",
      description: "As I traveled to Ireland with my family, I tried to capture my experience as best I could. Ireland is a beautiful country, where I have been fortunate enough to experience it. I wanted to capture the key greenish-yellow color that Ireland is known for. But I also wanted to show its beauty without color in some of my images to express its nature further.",
      modules: [
        { type: "grid", images: [
          { src: CDN + "4a88f425-7d89-4862-9dd8-5ac441025307_rw_1920.jpg?h=633ba1fa5192326a4621d89440474aeb", w: 1920, h: 1080 },
          { src: CDN + "bd5e0a2e-1973-4de1-909e-1e3b16e3d666_rw_1920.jpg?h=2ecc1119eb70894018887bfccd5fd24f", w: 1920, h: 1079 },
          { src: CDN + "891cdaab-f42b-4a7c-ab1a-ec88653ffc3d_rw_1920.jpg?h=022ddc7b4664342a97ea5462a2615754", w: 1920, h: 1080 },
          { src: CDN + "a02c04b1-d728-448a-b63a-47fc7d1eddab_rw_1920.jpg?h=f67fdb00e3bbbbe1369ed16405384bd5", w: 1920, h: 1079 },
          { src: CDN + "afe85b48-784d-4bdb-bfd1-c520b27b2937_rw_1920.jpg?h=02ad05e80f67615b70e3c8d197d58edf", w: 1920, h: 1080 },
          { src: CDN + "5782c1f7-5ac9-4ff0-8634-15729c4a04d7_rw_1200.jpg?h=f16e35a919abbe4b860b9d40212996ed", w: 1152, h: 2048 },
          { src: CDN + "87e473f0-1781-4d48-bd91-66d26b547006_rw_1200.jpg?h=08f2d94cc4b032825fb4b49afc522a8f", w: 1152, h: 2048 },
          { src: CDN + "bf2f5126-7093-478f-bfec-b3f28d385ec0_rw_1920.jpg?h=31660042151418d8957632bb5a16174e", w: 1920, h: 1079 }
        ]}
      ]
    },

    "portugtal": {
      title: "Portugal",
      year: "2025",
      gallery: "work",
      cover: CDN + "9043ec49-e65a-4607-8f07-328bc874e2dd_car_4x3.jpg?h=ccbb4a7eaae0da19c4f8206fee8c7218",
      focus: "top",   // which part of the still to keep when the home page crops it to 16:9
      description: "Traveling around Portugal, I was fascinated by its color and complexion. Each new city and location I traveled to seemed to have a new feel. Some of the cities had a more monochrome feel, while others were cheerful and full of joy. I hoped to capture this essence in Portugal and express what I saw through a creative lense.",
      modules: [
        { type: "grid", images: [
          { src: CDN + "f535d71d-4905-446e-9fbd-44694ccd3251_rw_1920.jpg?h=05e77f735c45f1ca668152ef50a9c794", w: 1920, h: 1396 },
          { src: CDN + "f93c363a-ad45-494c-8b7b-c668c251d19d_rw_1920.jpg?h=0c5a8d5275a0facebe1af551acc84c95", w: 1920, h: 1920 },
          { src: CDN + "e7c255c4-8a03-41f1-a558-2fcebb3417f3_rw_1920.jpg?h=30f41efc139906194590a29e822dced7", w: 1920, h: 1920 },
          { src: CDN + "5abc78ce-96b4-4190-bb70-9cbf38803a62_rw_1920.jpg?h=4701e1c1f51dd8da19654a32a1b74351", w: 1536, h: 2048 },
          { src: CDN + "d697efac-93bc-49d3-95c3-691376111ec2_rw_1920.jpg?h=9607f200f6c73b8545265d04b9c09759", w: 1920, h: 1440 },
          { src: CDN + "4797961c-39de-4062-93a1-54d807c91fa7_rw_1920.jpg?h=6fe44e26febc8511d39eaa45d0145e97", w: 1920, h: 1598 },
          { src: CDN + "50c03d79-5243-417b-8eb6-b2816eb2be5a_rw_1920.jpg?h=32f38cff46c75d86eba81c639c34e60c", w: 1920, h: 1138 }
        ]}
      ]
    },

    "bus": {
      title: "Helping serve the community",
      year: "2025",
      gallery: "work",
      cover: CDN + "da45e8e4-9970-4fee-bbb9-c9513efd74cd_car_4x3.jpg?h=86d6f71f7622860ba9fd7b265cf3d019",
      homeStill: CDN + "cd8fdd67-5030-4733-a73a-a016f589cff9_rw_1920.jpg?h=2a5f6d791be05fe843f453c0651c7935",   // the picture on the home page
      description: "As a Methodist Christian, my church has always been in the community and helping those in need. I was able to capture the connection of my Church and the High school serving the community in unison. My goal was to capture the kindness that was being expressed by both parties.",
      modules: [
        { type: "grid", rows: 3, images: [   // `rows`: how many rows the photos share; fewer rows makes a shorter page
          { src: CDN + "96e3e2f8-1b6f-4e2e-8936-95d4aa2276d0_rw_1920.jpg?h=a1770bb6c10ca2512ee585f19008ecb5", w: 1920, h: 1193 },
          { src: CDN + "c9614dd2-ec42-4a44-aad2-d2c9b6d4f82a_rw_1920.jpg?h=e8add7e45c5cb5e2c47fb1db655ce836", w: 1920, h: 1090 },
          { src: CDN + "5956d712-aed5-462f-8909-7a5afa15d845_rw_1920.jpg?h=f6887886dc8d1a545779f3bcc2368287", w: 1920, h: 1080 },
          { src: CDN + "cd8fdd67-5030-4733-a73a-a016f589cff9_rw_1920.jpg?h=2a5f6d791be05fe843f453c0651c7935", w: 1920, h: 1080 },
          { src: CDN + "2995c213-d04e-448e-a3d5-4a81a37ef495_rw_1920.jpg?h=2ebfb51727f7d9023bec273677c218c6", w: 1920, h: 945 },
          { src: CDN + "60f64ad7-d53a-4633-b96d-5562296a9881_rw_1920.jpg?h=a8e8cfd9c6f07e9ff45ae0e68bf3c849", w: 1920, h: 1080 },
          { src: CDN + "d6fe745e-b5a9-40c1-83d5-888307c8c9a2_rw_1920.jpg?h=b05aaecaf8481c2102e206d9dcf2c8db", w: 1920, h: 1129 },
          { src: CDN + "f168a35e-6076-4dd2-9787-be7f1e083468_rw_1920.jpg?h=fa8c5b8292e0641709b19929ae74c866", w: 1920, h: 1080 }
        ]}
      ]
    },

    "savannah-pt2": {
      title: "Savannah",
      year: "2025",
      gallery: "work",
      cover: CDN + "8dddca62-7f4b-4335-9364-6a672537c265_car_4x3.png?h=c6e520f0ce0d6b48e1d541c188a1b225",
      homeStill: CDN + "abbe3d67-7078-4782-b042-2e274a48c0bd_rw_1920.png?h=3d454f2160a9b4fb23bb97ef2569cb50",   // the picture on the home page
      description: "Visiting Savannah for the first time was an experience I will never forget. I had traveled down to pay a visit to one of my best friends who goes to school down there, and the city was captivating. There was so much to explore in a new city and lots of variety throughout the city. I decided to capture pictures throughout my journey to Savannah and back to better express the adventure.",
      modules: [
        { type: "grid", images: [
          { src: CDN + "9615b131-0e1f-4ca5-9d6e-0ee24a5d8805_rw_1920.jpg?h=574fdd44876e802648c5b18e352407d3", w: 1920, h: 1732 },
          { src: CDN + "5dc85e41-ea09-4a8a-a8b7-7f2729000476_rw_1920.jpg?h=c9f59b9ab07b9510585f360af04f98e9", w: 1645, h: 1490 },
          { src: CDN + "1364ae7b-fd20-44d0-b67a-125235e87eb3_rw_1920.jpg?h=6881c9dc9543c90c879ab11229d29fc5", w: 1920, h: 1070 },
          { src: CDN + "783a8f01-39f5-43f0-ad18-a493d8546fd7_rw_1920.jpg?h=ebadf3a3b7267e14adad54f7cd87090a", w: 1920, h: 1440 },
          { src: CDN + "31005c38-b842-45f1-be68-f93b43f8c7c9_rw_1920.jpg?h=070e8f484a5b725fbe69c61049bc3f48", w: 1920, h: 1082 },
          { src: CDN + "abbe3d67-7078-4782-b042-2e274a48c0bd_rw_1920.png?h=3d454f2160a9b4fb23bb97ef2569cb50", w: 1920, h: 1371 },
          { src: CDN + "10e0fce8-c8e5-46e8-a8b1-0299d92967c9_rw_1920.jpg?h=665e0adfa658b377b3559679c456b3c3", w: 1920, h: 1327 },
          { src: CDN + "4297e936-0163-473f-800d-b469427018bc_rw_1920.jpg?h=e6a09d80e6e41601ac794e7de388f041", w: 1738, h: 2048 }
        ]}
      ]
    }
  },

  /* ------------------------------------------------------------------------
     PAGES — standalone pages (not in a gallery).
     ------------------------------------------------------------------------ */
  pages: {
    "about-me": {
      title: "About",
      modules: [
        { type: "text", text:
          "I’m Ty, a Videographer and Photographer passionate about capturing stories that inspire. Ever since I picked up my first camera, I’ve been fascinated by the power of visuals to tell stories and create meaning in life. I started creating with photos as it was hard to understand editing software. I quickly fell in love with video and began to learn how to edit and create new meaningful content. Whether through photos or video, I strive to create engaging stories that evoke emotion and connection. Through storytelling, I hope to turn moments into lasting memories and give life to ideas through a creative lens." },
        { type: "image", src: CDN + "42fc4107-ec03-4d04-a52d-6222b02023dc_rw_1920.JPG?h=d2e4b9ac4493802bd3eaede073f0033d", w: 1920, h: 2396,
          crop: "16/9", focus: "50% 60%",   // the part shown on the page; a higher second number means less headroom
          alt: "Portrait of Ty Buermeyer under a stone archway" }
      ]
    },

    "contact": {
      title: "Contact",
      modules: [ { type: "form" } ]
    }
  },

  /* ------------------------------------------------------------------------
     CONTACT FORM
     The original form posted to Adobe. Pick ONE way to receive messages:
       1. formEndpoint: a free Formspree/Basin/Getform URL (recommended) —
          e.g. "https://formspree.io/f/abcdwxyz"
       2. email: opens the visitor's mail app with the message filled in.
     If both are empty the form explains it isn't connected yet.
     ------------------------------------------------------------------------ */
  contact: {
    formEndpoint: "",
    email: "",
    thankYou: "Thank you!"
  }
};
