


// Application Data
const appData = {
    currentUser: null,
    courses: [
        {
            id: 1,
            title: "HTML Fundamentals",
            description: "Learn the basics of building website structure",
            progress: 0,
            passed: false,
            lessons: [
                {
                    id: 1,
                    title: "Introduction to HTML",
                    content: `
                        <h3>What is HTML?</h3>
                        <p>HTML is a markup language used to create web pages. It stands for HyperText Markup Language.</p>
                        
                        <h4>Basic Structure:</h4>
                        <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;Page Title&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    `,
                    completed: false,
                    resources: [

                        { type: 'pdf', title: 'HTML Basics PDF', url: './x.pdf' },
                        
                        { type: 'video', title: 'HTML Introduction Video', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "What does HTML stand for?",
                            options: [
                                "HyperText Markup Language",
                                "HighTech Modern Language", 
                                "Hyper Transfer Markup Language",
                                "Home Tool Markup Language"
                            ],
                            correct: 0
                        },
                        {
                            question: "Which tag is used for the main heading?",
                            options: ["&lt;head&gt;", "&lt;h1&gt;", "&lt;header&gt;", "&lt;heading&gt;"],
                            correct: 1
                        },
                        {
                            question: "What is the purpose of the DOCTYPE declaration?",
                            options: [
                                "Defines the document type and version of HTML",
                                "Links to external CSS files", 
                                "Creates a new HTML document",
                                "Specifies the page title"
                            ],
                            correct: 0
                        },
{
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Hyper Trainer Marking Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which tag is used to create a paragraph?",
    options: ["&lt;p&gt;", "&lt;para&gt;", "&lt;text&gt;", "&lt;pg&gt;"],
    correct: 0
  },
  {
    question: "Which tag creates the largest heading?",
    options: ["&lt;h1&gt;", "&lt;h6&gt;", "&lt;header&gt;", "&lt;head&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to insert a line break?",
    options: ["&lt;br&gt;", "&lt;lb&gt;", "&lt;break&gt;", "&lt;line&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to insert an image?",
    options: ["&lt;img&gt;", "&lt;image&gt;", "&lt;pic&gt;", "&lt;src&gt;"],
    correct: 0
  },
  {
    question: "Which attribute provides alternative text for an image?",
    options: ["alt", "title", "text", "label"],
    correct: 0
  },
  {
    question: "Which tag is used to create a hyperlink?",
    options: ["&lt;a&gt;", "&lt;link&gt;", "&lt;href&gt;", "&lt;url&gt;"],
    correct: 0
  },
  {
    question: "Which attribute opens a link in a new tab?",
    options: ["target='_blank'", "window='_blank'", "open='new'", "href='_blank'"],
    correct: 0
  },
  {
    question: "Which tag defines the document title?",
    options: ["&lt;title&gt;", "&lt;meta&gt;", "&lt;head&gt;", "&lt;header&gt;"],
    correct: 0
  },
  {
    question: "Which tag contains the visible content of a webpage?",
    options: ["&lt;body&gt;", "&lt;main&gt;", "&lt;html&gt;", "&lt;content&gt;"],
    correct: 0
  },
  {
    question: "Which tag represents bold text?",
    options: ["&lt;b&gt;", "&lt;strong&gt;", "&lt;bold&gt;", "&lt;i&gt;"],
    correct: 0
  },
  {
    question: "Which tag inserts italic text?",
    options: ["&lt;i&gt;", "&lt;em&gt;", "&lt;italic&gt;", "&lt;it&gt;"],
    correct: 0
  },
  {
    question: "Which tag creates an ordered list?",
    options: ["&lt;ol&gt;", "&lt;ul&gt;", "&lt;li&gt;", "&lt;list&gt;"],
    correct: 0
  },
  {
    question: "Which tag creates an unordered list?",
    options: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;li&gt;", "&lt;list&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a list item?",
    options: ["&lt;li&gt;", "&lt;item&gt;", "&lt;listitem&gt;", "&lt;dt&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to define a form?",
    options: ["&lt;form&gt;", "&lt;input&gt;", "&lt;fieldset&gt;", "&lt;control&gt;"],
    correct: 0
  },
  {
    question: "Which attribute specifies the method of a form?",
    options: ["method", "action", "type", "submit"],
    correct: 0
  },
  {
    question: "Which attribute specifies where to send the form data?",
    options: ["action", "method", "target", "href"],
    correct: 0
  },
  {
    question: "Which input type creates a single-line text field?",
    options: ["&lt;input type='text'&gt;", "&lt;textarea&gt;", "&lt;input type='textarea'&gt;", "&lt;text&gt;"],
    correct: 0
  },
  {
    question: "Which input type creates a submit button?",
    options: ["&lt;input type='submit'&gt;", "&lt;input type='send'&gt;", "&lt;button&gt;", "&lt;btn&gt;"],
    correct: 0
  },
  {
    question: "Which attribute makes an input required?",
    options: ["required", "mandatory", "validate", "needed"],
    correct: 0
  },
  {
    question: "Which tag is used to embed a video?",
    options: ["&lt;video&gt;", "&lt;media&gt;", "&lt;movie&gt;", "&lt;embed&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to embed audio?",
    options: ["&lt;audio&gt;", "&lt;sound&gt;", "&lt;music&gt;", "&lt;media&gt;"],
    correct: 0
  },
  {
    question: "Which attribute enables autoplay for media?",
    options: ["autoplay", "auto", "play", "start"],
    correct: 0
  },
  {
    question: "Which tag adds metadata in the head?",
    options: ["&lt;meta&gt;", "&lt;headmeta&gt;", "&lt;info&gt;", "&lt;data&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to include internal CSS?",
    options: ["&lt;style&gt;", "&lt;css&gt;", "&lt;script&gt;", "&lt;design&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to include JavaScript?",
    options: ["&lt;script&gt;", "&lt;js&gt;", "&lt;javascript&gt;", "&lt;code&gt;"],
    correct: 0
  },
  {
    question: "Which attribute adds inline CSS to an element?",
    options: ["style", "class", "id", "css"],
    correct: 0
  },
  {
    question: "Which attribute assigns a class to an element?",
    options: ["class", "id", "name", "type"],
    correct: 0
  },
  {
    question: "Which attribute assigns a unique id to an element?",
    options: ["id", "class", "name", "unique"],
    correct: 0
  },
  {
    question: "Which tag is self-closing (void)?",
    options: ["&lt;img&gt;", "&lt;br&gt;", "&lt;input&gt;", "&lt;hr&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a table row?",
    options: ["&lt;tr&gt;", "&lt;td&gt;", "&lt;th&gt;", "&lt;row&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a table cell?",
    options: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;th&gt;", "&lt;cell&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a table header cell?",
    options: ["&lt;th&gt;", "&lt;td&gt;", "&lt;tr&gt;", "&lt;thead&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a caption for a table?",
    options: ["&lt;caption&gt;", "&lt;title&gt;", "&lt;table-title&gt;", "&lt;label&gt;"],
    correct: 0
  },
  {
    question: "Which tag groups related options in a select element?",
    options: ["&lt;optgroup&gt;", "&lt;group&gt;", "&lt;options&gt;", "&lt;selectgroup&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines an option in a select drop-down?",
    options: ["&lt;option&gt;", "&lt;opt&gt;", "&lt;item&gt;", "&lt;selectitem&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines navigation links?",
    options: ["&lt;nav&gt;", "&lt;menu&gt;", "&lt;links&gt;", "&lt;navigation&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines the header of a page or section?",
    options: ["&lt;header&gt;", "&lt;head&gt;", "&lt;top&gt;", "&lt;nav&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines the footer of a page or section?",
    options: ["&lt;footer&gt;", "&lt;end&gt;", "&lt;bottom&gt;", "&lt;close&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines contact information?",
    options: ["&lt;address&gt;", "&lt;contact&gt;", "&lt;info&gt;", "&lt;details&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used for line breaks?",
    options: ["&lt;br&gt;", "&lt;break&gt;", "&lt;lb&gt;", "&lt;newline&gt;"],
    correct: 0
  },
  {
    question: "Which tag inserts horizontal rule?",
    options: ["&lt;hr&gt;", "&lt;line&gt;", "&lt;rule&gt;", "&lt;divider&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used for emphasized text?",
    options: ["&lt;em&gt;", "&lt;i&gt;", "&lt;strong&gt;", "&lt;b&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used for important text (bold)?",
    options: ["&lt;strong&gt;", "&lt;b&gt;", "&lt;em&gt;", "&lt;important&gt;"],
    correct: 0
  },
  {
    question: "Which tag represents keyboard input?",
    options: ["&lt;kbd&gt;", "&lt;key&gt;", "&lt;inputkey&gt;", "&lt;keyboard&gt;"],
    correct: 0
  },
  {
    question: "Which tag represents sample output from a program?",
    options: ["&lt;samp&gt;", "&lt;code&gt;", "&lt;output&gt;", "&lt;pre&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to display calculation or script output?",
    options: ["&lt;output&gt;", "&lt;result&gt;", "&lt;calc&gt;", "&lt;res&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to embed SVG?",
    options: ["&lt;svg&gt;", "&lt;vector&gt;", "&lt;image svg&gt;", "&lt;graphic&gt;"],
    correct: 0
  },
  {
    question: "Which attribute on &lt;script&gt; loads JS asynchronously?",
    options: ["async", "defer", "load", "asyncLoad"],
    correct: 0
  },
  {
    question: "Which attribute on &lt;script&gt; defers execution until after parsing?",
    options: ["defer", "async", "wait", "postload"],
    correct: 0
  },
  {
    question: "Which input type creates a checkbox?",
    options: ["&lt;input type='checkbox'&gt;", "&lt;input type='check'&gt;", "&lt;checkbox&gt;", "&lt;input checkbox&gt;"],
    correct: 0
  },
  {
    question: "Which input type creates radio buttons?",
    options: ["&lt;input type='radio'&gt;", "&lt;input type='choice'&gt;", "&lt;radio&gt;", "&lt;input radio&gt;"],
    correct: 0
  },
  {
    question: "Which attribute on &lt;a&gt; provides tooltip text?",
    options: ["title", "alt", "tooltip", "hovertext"],
    correct: 0
  },
  {
    question: "Which attribute groups radio buttons together?",
    options: ["name", "id", "group", "value"],
    correct: 0
  },
 
  {
    question: "Which tag defines a description list?",
    options: ["&lt;dl&gt;", "&lt;ul&gt;", "&lt;ol&gt;", "&lt;list&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a term in a description list?",
    options: ["&lt;dt&gt;", "&lt;dd&gt;", "&lt;li&gt;", "&lt;term&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines the description/details of a term?",
    options: ["&lt;dd&gt;", "&lt;dt&gt;", "&lt;desc&gt;", "&lt;detail&gt;"],
    correct: 0
  },
  {
    question: "Which element provides a summary and can be toggled open/closed?",
    options: ["&lt;details&gt;", "&lt;summary&gt;", "&lt;toggle&gt;", "&lt;collapse&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines the summary label for &lt;details&gt;?",
    options: ["&lt;summary&gt;", "&lt;label&gt;", "&lt;caption&gt;", "&lt;title&gt;"],
    correct: 0
  },
  {
    question: "Which tag groups media and its caption?",
    options: ["&lt;figure&gt;", "&lt;media&gt;", "&lt;figuregroup&gt;", "&lt;imggroup&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a caption for a figure?",
    options: ["&lt;figcaption&gt;", "&lt;caption&gt;", "&lt;label&gt;", "&lt;title&gt;"],
    correct: 0
  },
  {
    question: "Which tag specifies the character encoding to UTF-8?",
    options: ["&lt;meta charset='utf-8'&gt;", "&lt;meta encoding='utf-8'&gt;", "&lt;meta charset='UTF8'&gt;", "&lt;meta utf='8'&gt;"],
    correct: 0
  },
  {
    question: "Which meta tag helps with responsive design on mobile?",
    options: ["&lt;meta name='viewport' content='width=device-width, initial-scale=1'&gt;", "&lt;meta name='mobile' content='true'&gt;", "&lt;meta responsive&gt;", "&lt;meta mobileview&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used to define a generic container with no special meaning?",
    options: ["&lt;div&gt;", "&lt;span&gt;", "&lt;section&gt;", "&lt;article&gt;"],
    correct: 0
  },
  {
    question: "Which tag is used for inline text containers?",
    options: ["&lt;span&gt;", "&lt;div&gt;", "&lt;section&gt;", "&lt;article&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines an article or independent piece of content?",
    options: ["&lt;article&gt;", "&lt;div&gt;", "&lt;section&gt;", "&lt;aside&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines content aside from the main page content?",
    options: ["&lt;aside&gt;", "&lt;footer&gt;", "&lt;header&gt;", "&lt;nav&gt;"],
    correct: 0
  },
  {
    question: "Which tag defines a navigation breadcrumb?",
    options: ["&lt;nav&gt;", "&lt;ol&gt;", "&lt;breadcrumb&gt;", "&lt;ul&gt;"],
    correct: 0
  },
  {
    question: "Which link relation indicates an icon for the site?",
    options: ["rel='icon'", "rel='shortcut'", "rel='image'", "rel='logo'"],
    correct: 0
  },
  {
    question: "Which tag is used to include a favicon?",
    options: ["&lt;link rel='icon' href='...'&gt;", "&lt;icon href='...'&gt;", "&lt;favicon&gt;", "&lt;link favicon='...'&gt;"],
    correct: 0
  },
  {
    question: "Which HTTP method is typically used to retrieve data from a form?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correct: 0
  },
  {
    question: "Which HTTP method is typically used to send form data to be processed?",
    options: ["POST", "GET", "PUT", "DELETE"],
    correct: 0
  },
  {
    question: "Which attribute specifies placeholder text for an input?",
    options: ["placeholder", "hint", "title", "value"],
    correct: 0
  },
  {
    question: "Which attribute restricts the maximum length of user input?",
    options: ["maxlength", "max", "size", "limit"],
    correct: 0
  },
  {
    question: "Which attribute disables an input field?",
    options: ["disabled", "readonly", "locked", "noinput"],
    correct: 0
  },
  {
    question: "Which attribute makes an input read-only?",
    options: ["readonly", "disabled", "immutable", "fixed"],
    correct: 0
  }







                        
                    ]
                },
                {
                    id: 2,
                    title: "HTML Elements and Tags",
                    content: `
                        <h3>Basic HTML Elements</h3>
                        <p>Elements are the building blocks of HTML pages.</p>
                        
                        <h4>Common Tags:</h4>
                        <ul>
                            <li>&lt;h1&gt; to &lt;h6&gt; for headings</li>
                            <li>&lt;p&gt; for paragraphs</li>
                            <li>&lt;a&gt; for links</li>
                            <li>&lt;img&gt; for images</li>
                            <li>&lt;div&gt; for divisions</li>
                        </ul>
                    `,
                    completed: false,
                    resources: [
                        { type: 'pdf', title: 'HTML Elements Guide', url: 'x.pdf' },
                        { type: 'video', title: 'Working with HTML Tags', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "Which tag is used for links?",
                            options: ["&lt;link&gt;", "&lt;a&gt;", "&lt;href&gt;"],
                            correct: 1
                        },







                    ]
                }
            ],
            exam: {
                mcq: [
                    {
                        id: 1,
                        question: "What does HTML stand for?",
                        options: [
                            "HyperText Markup Language",
                            "HighTech Modern Language",
                            "Hyper Transfer Markup Language",
                            "Home Tool Markup Language"
                        ],


                        
                        correct: 0,
                        explanation: "HTML stands for HyperText Markup Language, which is the standard markup language for creating web pages."
                    },
                    {
                        id: 2,
                        question: "Which HTML element is used for the largest heading?",
                        options: ["&lt;h6&gt;", "&lt;heading&gt;", "&lt;h1&gt;", "&lt;head&gt;"],
                        correct: 2,
                        explanation: "The &lt;h1&gt; element is used for the most important heading (largest size) on a webpage."
                    },
                    {
                        id: 3,
                        question: "What is the correct HTML element for inserting a line break?",
                        options: ["&lt;break&gt;", "&lt;lb&gt;", "&lt;br&gt;", "&lt;newline&gt;"],
                        correct: 2,
                        explanation: "The &lt;br&gt; tag inserts a single line break and is an empty tag (no closing tag needed)."
                    },
                    {
                        id: 4,
                        question: "Which attribute is used to provide an alternate text for an image?",
                        options: ["src", "alt", "title", "href"],
                        correct: 1,
                        explanation: "The alt attribute provides alternative text for an image if it cannot be displayed."
                    },
                    {
                        id: 5,
                        question: "What is the root element of an HTML document?",
                        options: ["&lt;head&gt;", "&lt;body&gt;", "&lt;html&gt;", "&lt;root&gt;"],
                        correct: 2,
                        explanation: "The &lt;html&gt; element is the root element that contains all other HTML elements."
                    },
                    {
                        id: 6,
                        question: "Which tag is used to define a table row?",
                        options: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;table&gt;", "&lt;th&gt;"],
                        correct: 1,
                        explanation: "The &lt;tr&gt; tag defines a row in an HTML table."
                    },
                    {
                        id: 7,
                        question: "What does the &lt;meta&gt; tag typically contain?",
                        options: [
                            "Page content",
                            "Document metadata",
                            "Navigation links",
                            "Styling information"
                        ],
                        correct: 1,
                        explanation: "The &lt;meta&gt; tag contains metadata about the HTML document."
                    },
                    {
                        id: 8,
                        question: "Which tag is used for the largest heading?",
                        options: ["&lt;h6&gt;", "&lt;h1&gt;", "&lt;heading&gt;", "&lt;head&gt;"],
                        correct: 1,
                        explanation: "The &lt;h1&gt; element is used for the most important heading (largest size) on a webpage."
                    },
                    {
                        id: 9,
                        question: "What is the purpose of the &lt;title&gt; tag?",
                        options: [
                            "Defines the page title in browser tab",
                            "Creates a visible title on the page",
                            "Links to external resources",
                            "Defines the document type"
                        ],
                        correct: 0,
                        explanation: "The &lt;title&gt; tag defines the title of the document shown in the browser's title bar or page tab."
                    },
                    {
                        id: 10,
                        question: "Which character entity is used for a non-breaking space?",
                        options: ["&nbsp;", "&space;", "&break;", "&gap;"],
                        correct: 0,
                        explanation: "&nbsp; is the character entity for a non-breaking space in HTML."
                    },
                    {
                        id: 11,
                        question: "What does the &lt;div&gt; element do?",
                        options: [
                            "Creates a division or section",
                            "Defines important text",
                            "Inserts a horizontal line",
                            "Creates a clickable button"
                        ],
                        correct: 0,
                        explanation: "The &lt;div&gt; element is used as a container for HTML elements and is often used for layout purposes."
                    },
                    {
                        id: 12,
                        question: "Which tag is used for emphasized text?",
                        options: ["&lt;strong&gt;", "&lt;em&gt;", "&lt;bold&gt;", "&lt;italic&gt;"],
                        correct: 1,
                        explanation: "The &lt;em&gt; tag is used to define emphasized text, typically displayed in italic."
                    },
                    {
                        id: 13,
                        question: "What is the correct way to create a dropdown list?",
                        options: ["&lt;list&gt;", "&lt;select&gt;", "&lt;dropdown&gt;", "&lt;option&gt;"],
                        correct: 1,
                        explanation: "The &lt;select&gt; element is used to create a drop-down list."
                    },
                    {
                        id: 14,
                        question: "Which attribute is used to make a checkbox checked by default?",
                        options: ["selected", "checked", "default", "active"],
                        correct: 1,
                        explanation: "The checked attribute specifies that an input element should be pre-selected when the page loads."
                    },
                    {
                        id: 15,
                        question: "What does the &lt;span&gt; element typically do?",
                        options: [
                            "Creates a block-level container",
                            "Groups inline elements",
                            "Defines a section",
                            "Creates a new line"
                        ],
                        correct: 1,
                        explanation: "The &lt;span&gt; element is an inline container used to mark up a part of a text or document."
                    },
                    {
                        id: 16,
                        question: "Which tag is used for a paragraph?",
                        options: ["&lt;para&gt;", "&lt;p&gt;", "&lt;paragraph&gt;", "&lt;text&gt;"],
                        correct: 1,
                        explanation: "The &lt;p&gt; tag defines a paragraph in HTML."
                    },
                    {
                        id: 17,
                        question: "What is the purpose of the &lt;form&gt; element?",
                        options: [
                            "Creates a table",
                            "Defines a form for user input",
                            "Styles the document",
                            "Creates a navigation menu"
                        ],
                        correct: 1,
                        explanation: "The &lt;form&gt; element is used to create an HTML form for user input."
                    },
                    {
                        id: 18,
                        question: "Which attribute specifies where to open a linked document?",
                        options: ["href", "target", "link", "url"],
                        correct: 1,
                        explanation: "The target attribute specifies where to open the linked document."
                    },
                    {
                        id: 19,
                        question: "What does the &lt;nav&gt; element represent?",
                        options: [
                            "Navigation links",
                            "Main content",
                            "Header section",
                            "Footer information"
                        ],
                        correct: 0,
                        explanation: "The &lt;nav&gt; element defines a set of navigation links."
                    },
                    {
                        id: 20,
                        question: "Which tag is used for a line break without starting a new paragraph?",
                        options: ["&lt;break&gt;", "&lt;lb&gt;", "&lt;br&gt;", "&lt;newline&gt;"],
                        correct: 2,
                        explanation: "The &lt;br&gt; tag inserts a single line break without starting a new paragraph."
                    },
                    {
                        id: 21,
                        question: "What is the correct HTML5 doctype declaration?",
                        options: [
                            "&lt;!DOCTYPE html&gt;",
                            "&lt;!DOCTYPE HTML5&gt;",
                            "&lt;!DOCTYPE HTML PUBLIC&gt;",
                            "&lt;!DOCTYPE XHTML&gt;"
                        ],
                        correct: 0,
                        explanation: "&lt;!DOCTYPE html&gt; is the correct declaration for HTML5 documents."
                    },
                    {
                        id: 22,
                        question: "Which tag is used to define important text?",
                        options: ["&lt;important&gt;", "&lt;strong&gt;", "&lt;bold&gt;", "&lt;em&gt;"],
                        correct: 1,
                        explanation: "The &lt;strong&gt; tag is used to define text with strong importance, typically displayed in bold."
                    },
                    {
                        id: 23,
                        question: "What does the &lt;footer&gt; element typically contain?",
                        options: [
                            "Navigation links",
                            "Copyright information",
                            "Main content",
                            "Header images"
                        ],
                        correct: 1,
                        explanation: "The &lt;footer&gt; element typically contains copyright information, contact information, etc."
                    },
                    {
                        id: 24,
                        question: "Which attribute is used to specify that an input field must be filled out?",
                        options: ["required", "mandatory", "mustfill", "necessary"],
                        correct: 0,
                        explanation: "The required attribute specifies that an input field must be filled out before submitting the form."
                    },
                    {
                        id: 25,
                        question: "What is the purpose of the &lt;aside&gt; element?",
                        options: [
                            "Main content area",
                            "Sidebar content",
                            "Header section",
                            "Footer content"
                        ],
                        correct: 1,
                        explanation: "The &lt;aside&gt; element defines content aside from the content it is placed in (like a sidebar)."
                    },
                    {
                        id: 26,
                        question: "Which tag is used to create an ordered list?",
                        options: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;li&gt;", "&lt;list&gt;"],
                        correct: 1,
                        explanation: "The &lt;ol&gt; tag defines an ordered list."
                    },
                    {
                        id: 27,
                        question: "What is the purpose of the &lt;main&gt; element?",
                        options: [
                            "Contains the main content",
                            "Defines the header",
                            "Creates navigation",
                            "Styles the page"
                        ],
                        correct: 0,
                        explanation: "The &lt;main&gt; tag specifies the main content of a document."
                    },
                    {
                        id: 28,
                        question: "Which attribute is used to specify the character encoding?",
                        options: ["charset", "encoding", "char", "type"],
                        correct: 0,
                        explanation: "The charset attribute specifies the character encoding for the HTML document."
                    },
                    {
                        id: 29,
                        question: "What does the &lt;article&gt; element represent?",
                        options: [
                            "Independent, self-contained content",
                            "Navigation section",
                            "Sidebar content",
                            "Header information"
                        ],
                        correct: 0,
                        explanation: "The &lt;article&gt; element specifies independent, self-contained content."
                    },
                    {
                        id: 30,
                        question: "Which tag is used to embed an image?",
                        options: ["&lt;image&gt;", "&lt;img&gt;", "&lt;pic&gt;", "&lt;picture&gt;"],
                        correct: 1,
                        explanation: "The &lt;img&gt; tag is used to embed an image in an HTML page."
                    }
                ],
                essay: [
                    {
                        id: 1,
                        question: "Explain the difference between &lt;div&gt; and &lt;span&gt; elements in HTML.",
                        modelAnswer: "The &lt;div&gt; element is a block-level element used to group content and create sections, while &lt;span&gt; is an inline element used to style or manipulate specific portions of text within a block-level element. &lt;div&gt; creates a new line before and after itself, whereas &lt;span&gt; does not break the flow of content.",
                        keywords: ["block-level", "inline", "group content", "style text", "flow"]
                    },
                    {
                        id: 2,
                        question: "Describe the purpose and structure of HTML5 semantic elements.",
                        modelAnswer: "HTML5 semantic elements provide meaning to the structure of web pages. Key semantic elements include: &lt;header&gt; for introductory content, &lt;nav&gt; for navigation links, &lt;main&gt; for main content, &lt;article&gt; for self-contained content, &lt;section&gt; for thematic grouping, &lt;aside&gt; for sidebar content, and &lt;footer&gt; for closing content. These improve accessibility, SEO, and code readability.",
                        keywords: ["semantic", "meaning", "structure", "accessibility", "SEO", "header", "nav", "main", "article", "section", "aside", "footer"]
                    },
                    {
                        id: 3,
                        question: "Explain the importance of web accessibility and how HTML supports it.",
                        modelAnswer: "Web accessibility ensures that websites are usable by people with disabilities. HTML supports accessibility through: semantic elements that provide meaning to screen readers, alt attributes for images, proper heading hierarchy, form labels, ARIA attributes for complex widgets, and keyboard navigation support. This creates an inclusive web experience for all users.",
                        keywords: ["accessibility", "disabilities", "semantic", "screen readers", "alt attributes", "heading hierarchy", "form labels", "ARIA", "keyboard navigation", "inclusive"]
                    },
                    {
                        id: 4,
                        question: "Describe the HTML form elements and their attributes.",
                        modelAnswer: "HTML forms use elements like &lt;form&gt; (container), &lt;input&gt; (various types), &lt;textarea&gt; (multi-line text), &lt;select&gt; (dropdown), &lt;button&gt; (submit/reset). Important attributes include: name (identifies data), type (input type), required (mandatory field), placeholder (hint text), value (default value). Forms collect user input for processing.",
                        keywords: ["form", "input", "textarea", "select", "button", "name", "type", "required", "placeholder", "value", "user input"]
                    },
                    {
                        id: 5,
                        question: "Explain the difference between GET and POST methods in form submission.",
                        modelAnswer: "GET method appends form data to the URL in name/value pairs, suitable for non-sensitive data and bookmarkable requests. POST method sends data in the request body, more secure for sensitive information and can handle larger amounts of data. GET is visible in browser history, while POST is not cached or saved.",
                        keywords: ["GET", "POST", "URL parameters", "request body", "security", "sensitive data", "browser history", "cached"]
                    },
                    {
                        id: 6,
                        question: "Describe the role of meta tags in HTML and provide examples.",
                        modelAnswer: "Meta tags provide metadata about the HTML document. Examples include: charset (character encoding), viewport (responsive design), description (page description), keywords (SEO), author (page author), and refresh (page redirect). They don't display on the page but help browsers and search engines understand the content.",
                        keywords: ["meta tags", "metadata", "charset", "viewport", "description", "keywords", "author", "refresh", "SEO", "browsers"]
                    },
                    {
                        id: 7,
                        question: "Explain the concept of responsive images in HTML5.",
                        modelAnswer: "HTML5 provides responsive image solutions through: srcset attribute (multiple image sources for different resolutions), sizes attribute (image display sizes), and &lt;picture&gt; element (art direction for different viewports). These ensure optimal image loading based on device capabilities and screen sizes, improving performance and user experience.",
                        keywords: ["responsive images", "HTML5", "srcset", "sizes", "picture element", "art direction", "viewports", "performance", "user experience"]
                    },
                    {
                        id: 8,
                        question: "Describe the HTML table structure and its elements.",
                        modelAnswer: "HTML tables use &lt;table&gt; (container), &lt;tr&gt; (table row), &lt;th&gt; (table header), &lt;td&gt; (table data). Additional elements include: &lt;caption&gt; (table title), &lt;thead&gt; (header group), &lt;tbody&gt; (body group), &lt;tfoot&gt; (footer group). Tables organize data into rows and columns for clear presentation of tabular information.",
                        keywords: ["table", "tr", "th", "td", "caption", "thead", "tbody", "tfoot", "rows", "columns", "tabular data"]
                    },
                    {
                        id: 9,
                        question: "Explain the importance of proper HTML document structure.",
                        modelAnswer: "Proper HTML structure ensures: accessibility for screen readers, better SEO through semantic markup, maintainable code organization, consistent rendering across browsers, and improved performance. It includes using appropriate doctype, language declaration, semantic elements, logical heading hierarchy, and valid markup according to W3C standards.",
                        keywords: ["document structure", "accessibility", "SEO", "semantic markup", "maintainable", "browser rendering", "performance", "doctype", "W3C standards"]
                    },
                    {
                        id: 10,
                        question: "Describe the process of embedding multimedia content in HTML.",
                        modelAnswer: "HTML supports multimedia through: &lt;img&gt; for images, &lt;audio&gt; for sound, &lt;video&gt; for videos, and &lt;iframe&gt; for external content. Key attributes include: src (source file), controls (playback controls), autoplay, loop, and poster (video thumbnail). Modern HTML5 provides native multimedia support without requiring plugins.",
                        keywords: ["multimedia", "img", "audio", "video", "iframe", "src", "controls", "autoplay", "loop", "poster", "HTML5", "plugins"]
                    }
                ]
            }
        },
        {
            id: 2,
            title: "CSS Styling",
            description: "Learn to style and design beautiful websites",
            progress: 0,
            passed: false,
            lessons: [
                {
                    id: 1,
                    title: "CSS Introduction",
                    content: `
                        <h3>What is CSS?</h3>
                        <p>CSS (Cascading Style Sheets) is used to style and layout web pages.</p>
                        
                        <h4>Basic Syntax:</h4>
                        <pre><code>selector {
    property: value;
}</code></pre>
                        
                        <h4>Example:</h4>
                        <pre><code>body {
    background-color: lightblue;
    font-family: Arial, sans-serif;
}

h1 {
    color: navy;
    text-align: center;
}</code></pre>
                    `,
                    completed: false,
                    resources: [
                        { type: 'pdf', title: 'CSS Basics Guide', url: 'C:\A\Abdelrahman\HTML\ppppppp.pdf' },
                        { type: 'video', title: 'CSS Introduction Video', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "What does CSS stand for?",
                            options: [
                                "Computer Style Sheets",
                                "Cascading Style Sheets", 
                                "Creative Style System",
                                "Colorful Style Sheets"
                            ],
                            correct: 1
                        },
                        {
                            question: "Which property is used to change text color?",
                            options: ["text-color", "color", "font-color", "text-style"],
                            correct: 1
                        },

{
    question: "What does CSS stand for?",
    options: [
        "Computer Style Sheets",
        "Cascading Style Sheets", 
        "Creative Style System",
        "Colorful Style Sheets"
    ],
    correct: 1
},
{
    question: "Which property is used to change text color?",
    options: ["text-color", "color", "font-color", "text-style"],
    correct: 1
},
{
    question: "Which property controls the size of text?",
    options: ["font-size", "text-size", "size", "font-style"],
    correct: 0
},
{
    question: "Which property is used to change the background color?",
    options: ["background-color", "color", "bg-color", "background-style"],
    correct: 0
},
{
    question: "Which property makes text bold?",
    options: ["font-weight", "bold", "text-bold", "font-style"],
    correct: 0
},
{
    question: "Which property controls the spacing between lines?",
    options: ["line-height", "spacing", "line-space", "text-height"],
    correct: 0
},
{
    question: "Which property centers text horizontally?",
    options: ["text-align", "align", "center", "horizontal-align"],
    correct: 0
},
{
    question: "Which property changes the font family?",
    options: ["font-family", "family", "text-font", "font-type"],
    correct: 0
},
{
    question: "Which CSS unit is relative to the root font-size?",
    options: ["em", "px", "rem", "%"],
    correct: 2
},
{
    question: "Which CSS unit is absolute?",
    options: ["px", "em", "rem", "%"],
    correct: 0
},
{
    question: "Which property changes the width of an element?",
    options: ["width", "size", "element-width", "box-width"],
    correct: 0
},
{
    question: "Which property adds space inside an element?",
    options: ["padding", "margin", "spacing", "gap"],
    correct: 0
},
{
    question: "Which property adds space outside an element?",
    options: ["padding", "margin", "outline", "border"],
    correct: 1
},
{
    question: "Which property draws a line around an element?",
    options: ["border", "outline", "padding", "margin"],
    correct: 0
},
{
    question: "Which property is used to control element visibility?",
    options: ["visibility", "display", "show", "opacity"],
    correct: 0
},
{
    question: "Which value hides an element but keeps its space?",
    options: ["visibility: hidden", "display: none", "opacity: 0", "hide: true"],
    correct: 0
},
{
    question: "Which value hides an element and removes its space?",
    options: ["display: none", "visibility: hidden", "opacity: 0", "remove: true"],
    correct: 0
},
{
    question: "Which property controls transparency?",
    options: ["opacity", "alpha", "visibility", "filter"],
    correct: 0
},
{
    question: "Which property makes text uppercase?",
    options: ["text-transform", "font-style", "capitalize", "text-case"],
    correct: 0
},
{
    question: "Which value transforms text to uppercase?",
    options: ["uppercase", "upper", "capitalize", "big"],
    correct: 0
},
{
    question: "Which property controls the cursor appearance?",
    options: ["cursor", "mouse", "pointer", "hover"],
    correct: 0
},
{
    question: "Which property changes the display type of an element?",
    options: ["display", "type", "element", "view"],
    correct: 0
},
{
    question: "Which value makes an element a block element?",
    options: ["block", "inline", "flex", "grid"],
    correct: 0
},
{
    question: "Which value makes an element inline?",
    options: ["inline", "block", "flex", "grid"],
    correct: 0
},
{
    question: "Which property changes how elements are positioned?",
    options: ["position", "display", "align", "float"],
    correct: 0
},
{
    question: "Which position value keeps the element in place even when scrolling?",
    options: ["fixed", "absolute", "relative", "static"],
    correct: 0
},
{
    question: "Which property moves an element to the right?",
    options: ["left", "right", "margin-left", "padding-right"],
    correct: 0
},
{
    question: "Which property controls the shadow of a box?",
    options: ["box-shadow", "shadow", "element-shadow", "border-shadow"],
    correct: 0
},
{
    question: "Which property controls the shadow of text?",
    options: ["text-shadow", "font-shadow", "shadow", "text-style"],
    correct: 0
},
{
    question: "Which property rounds element corners?",
    options: ["border-radius", "corner-round", "radius", "round-edge"],
    correct: 0
},
{
    question: "Which property sets the maximum width of an element?",
    options: ["max-width", "width", "min-width", "limit-width"],
    correct: 0
},
{
    question: "Which property sets the minimum width?",
    options: ["min-width", "width", "max-width", "limit-width"],
    correct: 0
},
{
    question: "Which property controls flexbox direction?",
    options: ["flex-direction", "direction", "flow", "layout"],
    correct: 0
},
{
    question: "Which value arranges flex items horizontally?",
    options: ["row", "column", "horizontal", "inline"],
    correct: 0
},
{
    question: "Which value arranges flex items vertically?",
    options: ["column", "row", "vertical", "stack"],
    correct: 0
},
{
    question: "Which property aligns items along the main axis in flexbox?",
    options: ["justify-content", "align-items", "flex-align", "layout-align"],
    correct: 0
},
{
    question: "Which property aligns items across the cross axis?",
    options: ["align-items", "justify-content", "align-center", "cross-align"],
    correct: 0
},
{
    question: "Which property enables a grid layout?",
    options: ["display: grid", "grid", "layout: grid", "grid-enable"],
    correct: 0
},
{
    question: "Which property defines grid columns?",
    options: ["grid-template-columns", "grid-columns", "columns", "grid-size"],
    correct: 0
},
{
    question: "Which property defines grid rows?",
    options: ["grid-template-rows", "grid-rows", "rows", "grid-size"],
    correct: 0
},
{
    question: "Which property controls spacing between grid items?",
    options: ["gap", "padding", "margin", "space"],
    correct: 0
},
{
    question: "Which property selects an element by class?",
    options: [".class", "#class", "class", "class()"],
    correct: 0
},
{
    question: "Which property selects an element by ID?",
    options: ["#id", ".id", "id()", "select-id"],
    correct: 0
},
{
    question: "Which selector selects all elements?",
    options: ["*", "all", "element", "global"],
    correct: 0
},
{
    question: "Which selector selects direct children?",
    options: ["parent > child", "parent child", "parent + child", "parent ~ child"],
    correct: 0
},
{
    question: "Which selector selects elements with a specific attribute?",
    options: ["[attribute]", "(attribute)", "{attribute}", "<attribute>"],
    correct: 0
},
{
    question: "Which property sets the font style (italic, normal)?",
    options: ["font-style", "font-type", "text-style", "style"],
    correct: 0
},
{
    question: "Which property sets boldness of a font?",
    options: ["font-weight", "font-bold", "font-thickness", "weight"],
    correct: 0
},
{
    question: "Which property controls letter spacing?",
    options: ["letter-spacing", "word-spacing", "text-spacing", "spacing"],
    correct: 0
},
{
    question: "Which property controls word spacing?",
    options: ["word-spacing", "letter-spacing", "text-spacing", "spacing"],
    correct: 0
},
{
    question: "Which property sets the background image?",
    options: ["background-image", "bg-image", "image", "background-src"],
    correct: 0
},
{
    question: "Which property repeats a background image?",
    options: ["background-repeat", "repeat", "background-style", "image-repeat"],
    correct: 0
},
{
    question: "Which property sets the background size?",
    options: ["background-size", "bg-size", "size", "image-size"],
    correct: 0
},
{
    question: "Which property prevents background image repetition?",
    options: ["no-repeat", "none", "stop", "disable"],
    correct: 0
},
{
    question: "Which property sets an element's height?",
    options: ["height", "size-height", "element-height", "box-height"],
    correct: 0
},
{
    question: "Which property sets the border thickness?",
    options: ["border-width", "border-size", "border-thickness", "border"],
    correct: 0
},
{
    question: "Which property sets border style?",
    options: ["border-style", "border-type", "line-style", "style"],
    correct: 0
},
{
    question: "Which property sets border color?",
    options: ["border-color", "color", "border-style", "outline-color"],
    correct: 0
},
{
    question: "Which property adds a line below text?",
    options: ["text-decoration", "underline", "text-line", "line-style"],
    correct: 0
},
{
    question: "Which value underlines text?",
    options: ["underline", "line", "bottom-line", "text-line"],
    correct: 0
},
{
    question: "Which property makes an element float?",
    options: ["float", "position", "move", "push"],
    correct: 0
},
{
    question: "Which property clears floating elements?",
    options: ["clear", "float", "reset", "remove"],
    correct: 0
},
{
    question: "Which property controls list style?",
    options: ["list-style", "bullet", "list-type", "list-mark"],
    correct: 0
},
{
    question: "Which property removes list bullets?",
    options: ["list-style: none", "bullet: none", "list: no-bullet", "remove-bullet"],
    correct: 0
},
{
    question: "Which pseudo-class selects an element when hovered?",
    options: [":hover", ":active", ":focus", ":over"],
    correct: 0
},
{
    question: "Which pseudo-class selects an active element?",
    options: [":active", ":hover", ":click", ":focus"],
    correct: 0
},
{
    question: "Which pseudo-class selects a focused input?",
    options: [":focus", ":hover", ":active", ":selected"],
    correct: 0
},
{
    question: "Which pseudo-element targets the first letter?",
    options: ["::first-letter", "::letter", "::first", "::char"],
    correct: 0
},
{
    question: "Which pseudo-element targets the first line?",
    options: ["::first-line", "::line", "::first", "::top-line"],
    correct: 0
},
{
    question: "Which property sets how overflowing content is shown?",
    options: ["overflow", "scroll", "hidden", "clip"],
    correct: 0
},
{
    question: "Which value hides content that overflows?",
    options: ["hidden", "none", "clip", "no-overflow"],
    correct: 0
},
{
    question: "Which property controls table border collapse?",
    options: ["border-collapse", "table-border", "collapse", "border"],
    correct: 0
},
{
    question: "Which property sets the z-index?",
    options: ["z-index", "layer", "depth", "position-index"],
    correct: 0
},
{
    question: "Which property controls line through text?",
    options: ["text-decoration: line-through", "strike", "cross-text", "text-style"],
    correct: 0
},
{
    question: "Which value makes an element fully transparent?",
    options: ["opacity: 0", "visibility: hidden", "display: none", "filter: none"],
    correct: 0
},
{
    question: "Which property is used to change the background color?",
    options: ["bg-color", "background", "background-color", "color-bg"],
    correct: 2
},
{
    question: "Which property controls the size of the text?",
    options: ["font-style", "text-size", "font-size", "text-font"],
    correct: 2
},
{
    question: "Which CSS unit is relative to the root font size?",
    options: ["px", "em", "rem", "%"],
    correct: 2
}













                    ]
                }
            ],
            exam: {
                mcq: [
                    {
                        id: 1,
                        question: "What does CSS stand for?",
                        options: [
                            "Computer Style Sheets",
                            "Cascading Style Sheets",
                            "Creative Style System",
                            "Colorful Style Sheets"
                        ],
                        correct: 1,
                        explanation: "CSS stands for Cascading Style Sheets, which is used to style and layout web pages."
                    },
                    {
                        id: 2,
                        question: "Which property is used to change the background color?",
                        options: ["color", "bgcolor", "background-color", "background"],
                        correct: 2,
                        explanation: "The background-color property sets the background color of an element."
                    },
                    {
                        id: 3,
                        question: "How do you select an element with id 'header' in CSS?",
                        options: [".header", "#header", "*header", "header"],
                        correct: 1,
                        explanation: "The # selector is used to select elements by their id attribute."
                    },
                    {
                        id: 4,
                        question: "Which property is used to change the text alignment?",
                        options: ["text-align", "align", "text-position", "alignment"],
                        correct: 0,
                        explanation: "The text-align property is used to set the horizontal alignment of text."
                    },
                    {
                        id: 5,
                        question: "What is the default value of the position property?",
                        options: ["relative", "absolute", "static", "fixed"],
                        correct: 2,
                        explanation: "The default value of the position property is static."
                    },
                    {
                        id: 6,
                        question: "Which property controls the text size?",
                        options: ["text-style", "font-size", "text-size", "font-style"],
                        correct: 1,
                        explanation: "The font-size property sets the size of the text."
                    },
                    {
                        id: 7,
                        question: "How do you select all paragraph elements in CSS?",
                        options: [".p", "#p", "p", "paragraph"],
                        correct: 2,
                        explanation: "Element selectors target elements by their tag name."
                    },
                    {
                        id: 8,
                        question: "Which property is used to add space between elements?",
                        options: ["spacing", "margin", "padding", "gap"],
                        correct: 1,
                        explanation: "The margin property creates space around elements, outside of any defined borders."
                    },
                    {
                        id: 9,
                        question: "What does the 'float' property do?",
                        options: [
                            "Makes an element float above others",
                            "Positions an element to the left or right",
                            "Creates a floating animation",
                            "Makes text flow around an element"
                        ],
                        correct: 1,
                        explanation: "The float property specifies how an element should float, typically left or right."
                    },
                    {
                        id: 10,
                        question: "Which value of display property hides an element?",
                        options: ["hidden", "none", "invisible", "disable"],
                        correct: 1,
                        explanation: "display: none; completely removes the element from the document flow."
                    },
                    {
                        id: 11,
                        question: "How do you add a comment in CSS?",
                        options: ["// comment", "/* comment */", "&lt;!-- comment --&gt;", "' comment"],
                        correct: 1,
                        explanation: "CSS comments are written between /* and */ characters."
                    },
                    {
                        id: 12,
                        question: "Which property is used to create rounded corners?",
                        options: ["border-radius", "corner-radius", "round-border", "border-round"],
                        correct: 0,
                        explanation: "The border-radius property is used to add rounded corners to elements."
                    },
                    {
                        id: 13,
                        question: "What is the box model in CSS?",
                        options: [
                            "Content, Padding, Border, Margin",
                            "Width, Height, Depth, Color",
                            "Top, Right, Bottom, Left",
                            "Header, Body, Footer, Sidebar"
                        ],
                        correct: 0,
                        explanation: "The CSS box model describes the rectangular boxes generated for elements, consisting of content, padding, border, and margin."
                    },
                    {
                        id: 14,
                        question: "Which property controls the stacking order of elements?",
                        options: ["z-index", "stack-order", "layer", "depth"],
                        correct: 0,
                        explanation: "The z-index property specifies the stack order of an element."
                    },
                    {
                        id: 15,
                        question: "How do you make a list not display bullets?",
                        options: [
                            "list-style: none;",
                            "list-bullets: none;",
                            "bullets: hidden;",
                            "list-type: none;"
                        ],
                        correct: 0,
                        explanation: "list-style: none; removes the bullets or numbers from a list."
                    },
                    {
                        id: 16,
                        question: "Which property is used to change the cursor type?",
                        options: ["mouse", "cursor", "pointer", "click"],
                        correct: 1,
                        explanation: "The cursor property specifies the mouse cursor to be displayed when pointing over an element."
                    },
                    {
                        id: 17,
                        question: "What does 'em' unit represent in CSS?",
                        options: [
                            "Element measurement",
                            "Relative to font-size of element",
                            "Exact measurement",
                            "External measurement"
                        ],
                        correct: 1,
                        explanation: "The em unit is relative to the font-size of the element."
                    },
                    {
                        id: 18,
                        question: "Which property adds space inside an element?",
                        options: ["margin", "spacing", "padding", "inset"],
                        correct: 2,
                        explanation: "The padding property creates space inside an element, between the content and the border."
                    },
                    {
                        id: 19,
                        question: "How do you make text italic?",
                        options: ["font-style: italic;", "text-decoration: italic;", "style: italic;", "italic: true;"],
                        correct: 0,
                        explanation: "font-style: italic; makes the text italic."
                    },
                    {
                        id: 20,
                        question: "Which selector matches all elements?",
                        options: [".*", "#all", "*", "all"],
                        correct: 2,
                        explanation: "The universal selector (*) matches all elements in the document."
                    },
                    {
                        id: 21,
                        question: "What is the purpose of the 'clear' property?",
                        options: [
                            "Clears floating elements",
                            "Removes all styles",
                            "Clears the screen",
                            "Makes element transparent"
                        ],
                        correct: 0,
                        explanation: "The clear property specifies what should happen with the element that is next to a floating element."
                    },
                    {
                        id: 22,
                        question: "Which property controls text capitalization?",
                        options: ["text-case", "text-transform", "font-case", "capitalization"],
                        correct: 1,
                        explanation: "The text-transform property controls the capitalization of text."
                    },
                    {
                        id: 23,
                        question: "How do you center an element horizontally?",
                        options: [
                            "margin: 0 auto;",
                            "align: center;",
                            "position: center;",
                            "horizontal-align: center;"
                        ],
                        correct: 0,
                        explanation: "margin: 0 auto; centers a block-level element horizontally within its container."
                    },
                    {
                        id: 24,
                        question: "Which property creates a shadow behind an element?",
                        options: ["shadow", "box-shadow", "element-shadow", "drop-shadow"],
                        correct: 1,
                        explanation: "The box-shadow property attaches one or more shadows to an element."
                    },
                    {
                        id: 25,
                        question: "What does the 'overflow' property control?",
                        options: [
                            "Content that overflows element's box",
                            "Text overflow",
                            "Background overflow",
                            "Border overflow"
                        ],
                        correct: 0,
                        explanation: "The overflow property specifies what happens if content overflows an element's box."
                    },
                    {
                        id: 26,
                        question: "Which property is used for text decoration?",
                        options: ["text-decoration", "font-decoration", "text-style", "decoration"],
                        correct: 0,
                        explanation: "The text-decoration property specifies the decoration added to text."
                    },
                    {
                        id: 27,
                        question: "How do you make a background image not repeat?",
                        options: [
                            "background-repeat: no-repeat;",
                            "background: no-repeat;",
                            "repeat: none;",
                            "background-image: no-repeat;"
                        ],
                        correct: 0,
                        explanation: "background-repeat: no-repeat; sets the background image to not repeat."
                    },
                    {
                        id: 28,
                        question: "Which property sets the font family for an element?",
                        options: ["font-family", "text-font", "font-type", "family"],
                        correct: 0,
                        explanation: "The font-family property specifies the font for an element."
                    },
                    {
                        id: 29,
                        question: "What is the purpose of the 'position: relative' property?",
                        options: [
                            "Positions relative to its normal position",
                            "Positions relative to the viewport",
                            "Positions relative to parent",
                            "Positions relative to document"
                        ],
                        correct: 0,
                        explanation: "An element with position: relative; is positioned relative to its normal position."
                    },
                    {
                        id: 30,
                        question: "Which property controls the space between lines of text?",
                        options: ["line-height", "text-spacing", "line-spacing", "spacing"],
                        correct: 0,
                        explanation: "The line-height property specifies the height of a line."
                    }
                ],
                essay: [
                    {
                        id: 1,
                        question: "Explain the CSS Box Model and its components.",
                        modelAnswer: "The CSS Box Model describes the rectangular boxes generated for elements. It consists of: Content (the actual content of the box), Padding (clears an area around the content, inside the border), Border (goes around the padding and content), and Margin (clears an area outside the border). These properties allow precise control over element spacing and layout.",
                        keywords: ["content", "padding", "border", "margin", "spacing", "layout", "rectangular boxes"]
                    },
                    {
                        id: 2,
                        question: "Describe the difference between relative and absolute positioning in CSS.",
                        modelAnswer: "Relative positioning moves an element relative to its normal position without affecting other elements. Absolute positioning removes the element from the normal document flow and positions it relative to its nearest positioned ancestor. Fixed positioning is similar to absolute but relative to the viewport, while static is the default positioning.",
                        keywords: ["relative", "absolute", "fixed", "static", "document flow", "positioned ancestor", "viewport"]
                    },
                    {
                        id: 3,
                        question: "Explain CSS Flexbox and its main properties.",
                        modelAnswer: "CSS Flexbox is a layout model that allows efficient arrangement of elements within a container. Key properties include: display: flex (creates flex container), flex-direction (main axis direction), justify-content (alignment along main axis), align-items (alignment along cross axis), flex-wrap (wrapping behavior), and flex (grow/shrink basis). Flexbox simplifies complex layouts and responsive design.",
                        keywords: ["flexbox", "layout", "container", "flex-direction", "justify-content", "align-items", "flex-wrap", "responsive", "main axis", "cross axis"]
                    },
                    {
                        id: 4,
                        question: "Describe CSS Grid layout and its advantages.",
                        modelAnswer: "CSS Grid is a two-dimensional layout system that creates complex web layouts. Key properties include: display: grid, grid-template-columns/rows (defines tracks), grid-gap (spacing between items), and grid-area (item placement). Advantages include: precise control over both dimensions, responsive design capabilities, and simplified complex layouts compared to traditional methods.",
                        keywords: ["CSS Grid", "two-dimensional", "layout", "grid-template-columns", "grid-template-rows", "grid-gap", "grid-area", "responsive", "complex layouts"]
                    },
                    {
                        id: 5,
                        question: "Explain the concept of CSS specificity and how it works.",
                        modelAnswer: "CSS specificity determines which CSS rule is applied when multiple rules target the same element. Specificity is calculated based on selector types: inline styles (1000), IDs (100), classes/attributes/pseudo-classes (10), elements/pseudo-elements (1). The rule with highest specificity wins. Important declarations override specificity but should be used sparingly.",
                        keywords: ["specificity", "CSS rules", "selector types", "inline styles", "IDs", "classes", "elements", "important", "calculation"]
                    },
                    {
                        id: 6,
                        question: "Describe responsive web design principles and techniques.",
                        modelAnswer: "Responsive design ensures websites work well on various devices and screen sizes. Key techniques include: fluid grids (percentage-based layouts), flexible images (max-width: 100%), media queries (device-specific CSS), and mobile-first approach. CSS frameworks like Bootstrap and CSS Grid/Flexbox facilitate responsive design by providing built-in responsive utilities.",
                        keywords: ["responsive design", "fluid grids", "flexible images", "media queries", "mobile-first", "CSS frameworks", "Bootstrap", "devices", "screen sizes"]
                    },
                    {
                        id: 7,
                        question: "Explain CSS transitions and animations with examples.",
                        modelAnswer: "CSS transitions smoothly change property values over a specified duration (transition: property duration timing-function). CSS animations use @keyframes to define complex sequences (animation: name duration timing-function delay iteration-count). Examples include: hover effects (transitions) and loading spinners (animations). Both enhance user experience with smooth visual feedback.",
                        keywords: ["transitions", "animations", "@keyframes", "duration", "timing-function", "hover effects", "loading spinners", "user experience", "visual feedback"]
                    },
                    {
                        id: 8,
                        question: "Describe CSS preprocessors and their benefits.",
                        modelAnswer: "CSS preprocessors like Sass, Less, and Stylus extend CSS with features like variables, nesting, mixins, and functions. Benefits include: maintainable code through variables and modularization, reduced repetition with mixins, logical organization with nesting, and mathematical operations. Preprocessors compile to standard CSS that browsers can understand.",
                        keywords: ["preprocessors", "Sass", "Less", "Stylus", "variables", "nesting", "mixins", "functions", "maintainable", "modularization", "compilation"]
                    },
                    {
                        id: 9,
                        question: "Explain the concept of CSS architecture and methodologies.",
                        modelAnswer: "CSS architecture organizes styles for large-scale projects. Methodologies include: BEM (Block Element Modifier) for naming conventions, OOCSS (Object-Oriented CSS) for reusable components, and SMACSS (Scalable Modular Architecture) for categorization. Benefits include: maintainability, scalability, team collaboration, and reduced specificity conflicts through structured naming and organization.",
                        keywords: ["CSS architecture", "BEM", "OOCSS", "SMACSS", "naming conventions", "reusable components", "maintainability", "scalability", "team collaboration", "specificity"]
                    },
                    {
                        id: 10,
                        question: "Describe CSS optimization techniques for better performance.",
                        modelAnswer: "CSS optimization improves website performance through: minimizing and compressing CSS files, using efficient selectors (avoid universal selector), reducing repaints and reflows, leveraging hardware acceleration with transform/opacity, implementing critical CSS for above-the-fold content, and removing unused CSS. These techniques reduce file size and improve rendering speed.",
                        keywords: ["optimization", "performance", "minifying", "compressing", "efficient selectors", "repaints", "reflows", "hardware acceleration", "critical CSS", "rendering speed"]
                    }
                ]
            }
        },
        {
            id: 3,
            title: "JavaScript Programming",
            description: "Learn JavaScript for interactive web development",
            progress: 0,
            passed: false,
            lessons: [
                {
                    id: 1,
                    title: "JavaScript Basics",
                    content: `
                        <h3>Introduction to JavaScript</h3>
                        <p>JavaScript is a programming language that enables interactive web pages.</p>
                        
                        <h4>Your First JavaScript Program:</h4>
                        <pre><code>console.log("Hello, World!");</code></pre>
                        
                        <h4>Where to Write JavaScript:</h4>
                        <ul>
                            <li>Inside &lt;script&gt; tags in HTML</li>
                            <li>In external .js files</li>
                            <li>In browser developer console</li>
                        </ul>
                    `,
                    completed: false,
                    resources: [
                        { type: 'pdf', title: 'JavaScript Basics Guide', url: '#' },
                        { type: 'video', title: 'JavaScript Introduction', url: '#' },
                        { type: 'exercise', title: 'JavaScript Exercises', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "Which method is used to output to the console?",
                            options: ["print()", "console.log()", "log()", "output()"],
                            correct: 1
                        },
                        {
                            question: "JavaScript is primarily used for:",
                            options: ["Backend development", "Frontend interactivity", "Database management", "System programming"],
                            correct: 1
                        },


{
    question: "Which method is used to output to the console?",
    options: ["print()", "console.log()", "log()", "output()"],
    correct: 1
},
{
    question: "JavaScript is primarily used for:",
    options: ["Backend development", "Frontend interactivity", "Database management", "System programming"],
    correct: 1
},
{
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["//", "#", "/* */", "<!-- -->"],
    correct: 0
},
{
    question: "Which of the following is a JavaScript data type?",
    options: ["string", "integer", "character", "tuple"],
    correct: 0
},
{
    question: "How do you declare a variable in JavaScript?",
    options: ["var x;", "int x;", "dim x;", "let x;"],
    correct: 0
},
{
    question: "Which keyword is used to declare a block-scoped variable?",
    options: ["var", "let", "const", "both let and const"],
    correct: 3
},
{
    question: "Which operator is used for strict equality in JavaScript?",
    options: ["==", "=", "===", "!="],
    correct: 2
},
{
    question: "Which keyword is used to define a function?",
    options: ["func", "function", "def", "method"],
    correct: 1
},
{
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0
},
{
    question: "Which method removes the last element from an array?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    correct: 0
},
{
    question: "Which method removes the first element from an array?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    correct: 2
},
{
    question: "Which method adds an element to the beginning of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 3
},
{
    question: "Which operator is used for addition?",
    options: ["+", "-", "*", "/"],
    correct: 0
},
{
    question: "Which operator is used for multiplication?",
    options: ["+", "-", "*", "/"],
    correct: 2
},
{
    question: "Which operator is used for division?",
    options: ["+", "-", "*", "/"],
    correct: 3
},
{
    question: "Which operator is used for modulus?",
    options: ["%", "&", "^", "mod"],
    correct: 0
},
{
    question: "Which keyword is used to stop a loop?",
    options: ["break", "exit", "stop", "continue"],
    correct: 0
},
{
    question: "Which keyword skips the current iteration in a loop?",
    options: ["break", "continue", "skip", "next"],
    correct: 1
},
{
    question: "Which method converts a string to a number?",
    options: ["Number()", "String()", "parseInt()", "parseFloat()"],
    correct: 0
},
{
    question: "Which method parses a string and returns an integer?",
    options: ["Number()", "parseInt()", "parseFloat()", "Int()"],
    correct: 1
},
{
    question: "Which method parses a string and returns a floating-point number?",
    options: ["Number()", "parseInt()", "parseFloat()", "Float()"],
    correct: 2
},
{
    question: "Which of these is a falsy value in JavaScript?",
    options: ["0", "1", "true", "false"],
    correct: 0
},
{
    question: "Which of these is a truthy value in JavaScript?",
    options: ["0", "null", "undefined", "'hello'"],
    correct: 3
},
{
    question: "Which object stores key-value pairs in JavaScript?",
    options: ["Array", "Object", "Set", "Map"],
    correct: 1
},
{
    question: "Which object allows you to store unique values of any type?",
    options: ["Array", "Object", "Set", "Map"],
    correct: 2
},
{
    question: "Which method joins array elements into a string?",
    options: ["join()", "split()", "concat()", "merge()"],
    correct: 0
},
{
    question: "Which method splits a string into an array?",
    options: ["split()", "join()", "concat()", "slice()"],
    correct: 0
},
{
    question: "Which method removes whitespace from both ends of a string?",
    options: ["trim()", "strip()", "remove()", "clean()"],
    correct: 0
},
{
    question: "Which keyword declares a constant variable?",
    options: ["var", "let", "const", "immutable"],
    correct: 2
},
{
    question: "Which method converts a string to uppercase?",
    options: ["upper()", "toUpperCase()", "uppercase()", "up()"],
    correct: 1
},
{
    question: "Which method converts a string to lowercase?",
    options: ["lower()", "toLowerCase()", "tolower()", "down()"],
    correct: 1
},
{
    question: "Which of these is a JavaScript array method that creates a new array with all elements that pass a test?",
    options: ["map()", "filter()", "forEach()", "reduce()"],
    correct: 1
},
{
    question: "Which of these executes a function on each element of an array?",
    options: ["map()", "filter()", "forEach()", "reduce()"],
    correct: 2
},
{
    question: "Which of these reduces an array to a single value?",
    options: ["map()", "filter()", "forEach()", "reduce()"],
    correct: 3
},
{
    question: "Which of these creates a new array with the results of a function on each element?",
    options: ["map()", "filter()", "forEach()", "reduce()"],
    correct: 0
},
{
    question: "Which operator is used for logical AND?",
    options: ["&&", "||", "!", "and"],
    correct: 0
},
{
    question: "Which operator is used for logical OR?",
    options: ["&&", "||", "!", "or"],
    correct: 1
},
{
    question: "Which operator is used for logical NOT?",
    options: ["&&", "||", "!", "not"],
    correct: 2
},
{
    question: "Which statement is used to define a block of code executed if a condition is true?",
    options: ["if", "else", "switch", "case"],
    correct: 0
},
{
    question: "Which statement is used to define a block of code executed if a condition is false?",
    options: ["if", "else", "switch", "case"],
    correct: 1
},
{
    question: "Which statement is used to perform multiple conditional checks?",
    options: ["if", "else", "else if", "switch"],
    correct: 2
},
{
    question: "Which statement is used to select among multiple cases?",
    options: ["if", "else", "switch", "case"],
    correct: 2
},
{
    question: "Which statement defines a single case inside a switch?",
    options: ["case", "default", "if", "else if"],
    correct: 0
},
{
    question: "Which keyword defines the default case in a switch?",
    options: ["case", "default", "else", "otherwise"],
    correct: 1
},
{
    question: "Which keyword creates an object instance?",
    options: ["new", "instance", "create", "this"],
    correct: 0
},
{
    question: "Which of these accesses an object property using dot notation?",
    options: ["object.property", "object[property]", "object->property", "object:property"],
    correct: 0
},
{
    question: "Which of these accesses an object property using bracket notation?",
    options: ["object.property", "object[property]", "object->property", "object:property"],
    correct: 1
},
{
    question: "Which method returns the length of an array?",
    options: ["length()", ".length", "size()", "count()"],
    correct: 1
},
{
    question: "Which of these creates an empty array?",
    options: ["[]", "{}", "new Array", "new Object()"],
    correct: 0
},
{
    question: "Which method adds one or more elements to the end of an array and returns the new length?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0
},
{
    question: "Which method removes the first element of an array and returns that element?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    correct: 2
},
{
    question: "Which method adds one or more elements to the beginning of an array and returns the new length?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 3
},
{
    question: "Which method sorts the elements of an array in place?",
    options: ["sort()", "sorted()", "order()", "arrange()"],
    correct: 0
},
{
    question: "Which method returns a shallow copy of a portion of an array?",
    options: ["slice()", "splice()", "cut()", "copy()"],
    correct: 0
},
{
    question: "Which method changes the contents of an array by removing or replacing existing elements?",
    options: ["splice()", "slice()", "cut()", "copy()"],
    correct: 0
},
{
    question: "Which function parses a JSON string into a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "parseJSON()"],
    correct: 0
},
{
    question: "Which function converts a JavaScript object into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "stringify()"],
    correct: 1
},
{
    question: "Which of these is true about JavaScript functions?",
    options: ["They are objects", "They cannot be assigned to variables", "They cannot be passed as arguments", "They do not return values"],
    correct: 0
},
{
    question: "Which of these creates an arrow function?",
    options: ["function() {}", "() => {}", "def () {}", "lambda() {}"],
    correct: 1
},
{
    question: "Which keyword is used to define a class in JavaScript?",
    options: ["class", "function", "object", "struct"],
    correct: 0
},
{
    question: "Which keyword is used inside a class constructor to refer to the instance?",
    options: ["this", "self", "instance", "me"],
    correct: 0
},
{
    question: "Which of these is true about `let` variables?",
    options: ["Block-scoped", "Function-scoped", "Globally scoped only", "Not scoped"],
    correct: 0
},
{
    question: "Which of these is true about `var` variables?",
    options: ["Function-scoped", "Block-scoped", "Globally scoped only", "Not scoped"],
    correct: 0
},
{
    question: "Which keyword defines a block-scoped constant?",
    options: ["let", "var", "const", "constant"],
    correct: 2
},
{
    question: "Which method is used to select an element by its ID?",
    options: ["getElementById()", "querySelector()", "getElement()", "select()"],
    correct: 0
},
{
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Model", "Document Oriented Markup", "Data Order Model"],
    correct: 0
},
{
    question: "Which method is used to attach an event listener to an element?",
    options: ["on('click', ...)", "addEventListener('click', ...)", "attachEvent()", "listen()"],
    correct: 1
},
{
    question: "Which of these returns a Promise?",
    options: ["fetch()", "setTimeout()", "console.log()", "alert()"],
    correct: 0
},
{
    question: "Which keyword is used to declare an asynchronous function?",
    options: ["async", "await", "promise", "defer"],
    correct: 0
},
{
    question: "Which method stops an event from bubbling up the DOM tree?",
    options: ["preventDefault()", "stopPropagation()", "stopImmediate()", "halt()"],
    correct: 1
},
{
    question: "Which method creates a new array with the results of calling a provided function on every element?",
    options: ["map()", "forEach()", "filter()", "reduce()"],
    correct: 0
},
{
    question: "Which function parses a JSON string into a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "eval()", "parseJSON()"],
    correct: 0
},
{
    question: "Which operator is used for optional chaining?",
    options: ["?", "?.", "??", "||"],
    correct: 1
},
{
    question: "Which operator returns the type of a variable?",
    options: ["typeOf", "typeof", "TypeOf()", "getType()"],
    correct: 1
},
{
    question: "Which syntax creates a template literal?",
    options: ["'Hello ${name}'", "`Hello ${name}`", "\"Hello ${name}\"", "/Hello ${name}/"],
    correct: 1
},
{
    question: "Which method returns the index of the first element that satisfies a testing function?",
    options: ["indexOf()", "find()", "findIndex()", "filter()"],
    correct: 2
},
{
    question: "Which method copies the values of all enumerable own properties from one or more source objects to a target object (shallow copy)?",
    options: ["Object.assign()", "copy()", "clone()", "Object.clone()"],
    correct: 0
},
{
    question: "Which keyword is used to throw a custom error that can be caught with try/catch?",
    options: ["throw", "raise", "error", "catch"],
    correct: 0
}






                    ]
                }
            ],
            exam: {
                mcq: [
                    {
                        id: 1,
                        question: "Which of the following is NOT a JavaScript data type?",
                        options: ["string", "boolean", "integer", "undefined"],
                        correct: 2,
                        explanation: "JavaScript has number type (which includes integers and floats), but not a separate integer type. The main data types are: string, number, boolean, undefined, null, object, and symbol."
                    },
                    {
                        id: 2,
                        question: "What will 'typeof null' return in JavaScript?",
                        options: ["null", "undefined", "object", "number"],
                        correct: 2,
                        explanation: "This is a known quirk in JavaScript - typeof null returns 'object', which is considered a historical bug in the language."
                    },
                    {
                        id: 3,
                        question: "Which keyword creates a constant variable?",
                        options: ["let", "const", "var", "constant"],
                        correct: 1,
                        explanation: "The const keyword creates a constant variable that cannot be reassigned."
                    },
                    {
                        id: 4,
                        question: "What is the result of 2 + '2' in JavaScript?",
                        options: ["4", "22", "NaN", "Error"],
                        correct: 1,
                        explanation: "JavaScript performs type coercion and converts the number to string, resulting in string concatenation."
                    },
                    {
                        id: 5,
                        question: "How do you create a function in JavaScript?",
                        options: [
                            "function myFunc() {}",
                            "def myFunc() {}",
                            "func myFunc() {}",
                            "create function myFunc() {}"
                        ],
                        correct: 0,
                        explanation: "The function keyword is used to define a function in JavaScript."
                    },
                    {
                        id: 6,
                        question: "What does === operator check?",
                        options: [
                            "Value equality only",
                            "Value and type equality",
                            "Reference equality",
                            "Type equality only"
                        ],
                        correct: 1,
                        explanation: "The === operator checks both value and type equality, while == performs type coercion."
                    },
                    {
                        id: 7,
                        question: "Which method converts JSON string to JavaScript object?",
                        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
                        correct: 0,
                        explanation: "JSON.parse() converts a JSON string to a JavaScript object."
                    },
                    {
                        id: 8,
                        question: "What is the purpose of 'use strict';?",
                        options: [
                            "Enables strict mode for safer code",
                            "Uses strict equality",
                            "Imports strict library",
                            "Defines strict variables"
                        ],
                        correct: 0,
                        explanation: "'use strict'; enables strict mode which catches common coding errors and prevents unsafe actions."
                    },
                    {
                        id: 9,
                        question: "How do you add an element to the end of an array?",
                        options: ["push()", "append()", "add()", "insert()"],
                        correct: 0,
                        explanation: "The push() method adds one or more elements to the end of an array."
                    },
                    {
                        id: 10,
                        question: "What is the value of 'this' in a global context?",
                        options: ["undefined", "null", "window object", "global object"],
                        correct: 3,
                        explanation: "In browsers, 'this' in global context refers to the window object (global object)."
                    },
                    {
                        id: 11,
                        question: "Which loop is best for iterating over object properties?",
                        options: ["for loop", "while loop", "for...in loop", "do...while loop"],
                        correct: 2,
                        explanation: "The for...in loop iterates over the enumerable properties of an object."
                    },
                    {
                        id: 12,
                        question: "What does the 'NaN' value represent?",
                        options: [
                            "Not a Number",
                            "Null and None",
                            "No Answer Needed",
                            "Not Available Now"
                        ],
                        correct: 0,
                        explanation: "NaN stands for 'Not a Number' and represents an invalid number."
                    },
                    {
                        id: 13,
                        question: "How do you check if a variable is an array?",
                        options: [
                            "Array.isArray()",
                            "variable.isArray()",
                            "typeof variable === 'array'",
                            "variable instanceof Array"
                        ],
                        correct: 0,
                        explanation: "Array.isArray() is the recommended way to check if a variable is an array."
                    },
                    {
                        id: 14,
                        question: "What is the purpose of the 'addEventListener' method?",
                        options: [
                            "Adds events to elements",
                            "Listens for DOM events",
                            "Creates new events",
                            "Adds event handlers"
                        ],
                        correct: 3,
                        explanation: "addEventListener() attaches an event handler to the specified element."
                    },
                    {
                        id: 15,
                        question: "Which method removes the last element from an array?",
                        options: ["pop()", "remove()", "delete()", "shift()"],
                        correct: 0,
                        explanation: "The pop() method removes the last element from an array and returns that element."
                    },
                    {
                        id: 16,
                        question: "What is a closure in JavaScript?",
                        options: [
                            "A function with access to its outer scope",
                            "A way to close variables",
                            "A method to end functions",
                            "A type of loop"
                        ],
                        correct: 0,
                        explanation: "A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned."
                    },
                    {
                        id: 17,
                        question: "How do you convert a string to a number?",
                        options: ["Number()", "parseInt()", "parseFloat()", "All of the above"],
                        correct: 3,
                        explanation: "All these methods can convert strings to numbers in different ways."
                    },
                    {
                        id: 18,
                        question: "What is the DOM?",
                        options: [
                            "Document Object Model",
                            "Data Object Management",
                            "Digital Output Method",
                            "Document Order Model"
                        ],
                        correct: 0,
                        explanation: "DOM stands for Document Object Model, which represents the structure of HTML documents."
                    },
                    {
                        id: 19,
                        question: "Which keyword is used to handle exceptions?",
                        options: ["try...catch", "error...handle", "exception...catch", "try...except"],
                        correct: 0,
                        explanation: "The try...catch statement marks a block of statements to try and specifies a response if an exception is thrown."
                    },
                    {
                        id: 20,
                        question: "What does the 'querySelector' method do?",
                        options: [
                            "Selects the first matching element",
                            "Queries all databases",
                            "Selects all matching elements",
                            "Creates new selectors"
                        ],
                        correct: 0,
                        explanation: "querySelector() returns the first element that matches a specified CSS selector."
                    },
                    {
                        id: 21,
                        question: "How do you create an object in JavaScript?",
                        options: [
                            "{} object syntax",
                            "new Object()",
                            "Object.create()",
                            "All of the above"
                        ],
                        correct: 3,
                        explanation: "All these methods can be used to create objects in JavaScript."
                    },
                    {
                        id: 22,
                        question: "What is the purpose of the 'setTimeout' function?",
                        options: [
                            "Executes code after a delay",
                            "Sets time intervals",
                            "Measures execution time",
                            "Stops code execution"
                        ],
                        correct: 0,
                        explanation: "setTimeout() executes a function or specified piece of code once after a specified delay."
                    },
                    {
                        id: 23,
                        question: "Which operator returns the remainder of division?",
                        options: ["%", "mod", "rem", "//"],
                        correct: 0,
                        explanation: "The % operator returns the remainder of a division operation."
                    },
                    {
                        id: 24,
                        question: "What is hoisting in JavaScript?",
                        options: [
                            "Variable/function declarations moved to top",
                            "Lifting heavy objects",
                            "Importing modules",
                            "Elevating privileges"
                        ],
                        correct: 0,
                        explanation: "Hoisting is JavaScript's behavior of moving declarations to the top of their scope before code execution."
                    },
                    {
                        id: 25,
                        question: "How do you check if a property exists in an object?",
                        options: [
                            "'prop' in obj",
                            "obj.hasOwnProperty('prop')",
                            "obj.propertyExists('prop')",
                            "Both A and B"
                        ],
                        correct: 3,
                        explanation: "Both 'prop' in obj and obj.hasOwnProperty('prop') can check if a property exists."
                    },
                    {
                        id: 26,
                        question: "What is the difference between let and var?",
                        options: [
                            "let has block scope, var has function scope",
                            "var is newer than let",
                            "let can be redeclared, var cannot",
                            "There is no difference"
                        ],
                        correct: 0,
                        explanation: "let has block-level scope while var has function-level scope."
                    },
                    {
                        id: 27,
                        question: "What does the 'map()' method do?",
                        options: [
                            "Creates a new array with results of calling a function",
                            "Creates a geographical map",
                            "Maps object properties",
                            "Creates key-value pairs"
                        ],
                        correct: 0,
                        explanation: "map() creates a new array with the results of calling a provided function on every element."
                    },
                    {
                        id: 28,
                        question: "Which method joins array elements into a string?",
                        options: ["join()", "concat()", "toString()", "split()"],
                        correct: 0,
                        explanation: "The join() method joins all elements of an array into a string."
                    },
                    {
                        id: 29,
                        question: "What is an arrow function?",
                        options: [
                            "Shorter syntax for function expressions",
                            "A function that points somewhere",
                            "A type of callback",
                            "A mathematical function"
                        ],
                        correct: 0,
                        explanation: "Arrow functions provide a shorter syntax for writing function expressions and don't have their own 'this'."
                    },
                    {
                        id: 30,
                        question: "Which method is used to convert a JavaScript object to JSON string?",
                        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toString()"],
                        correct: 1,
                        explanation: "JSON.stringify() converts a JavaScript object to a JSON string."
                    }
                ],
                essay: [
                    {
                        id: 1,
                        question: "Explain the concept of closures in JavaScript with an example.",
                        modelAnswer: "A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned. This happens because the inner function maintains a reference to its lexical environment. Example: function outer() { let count = 0; return function inner() { count++; return count; } } const counter = outer(); counter(); // returns 1. The inner function remembers the count variable from its outer scope.",
                        keywords: ["closures", "outer scope", "enclosing scope", "lexical environment", "reference", "inner function", "outer function", "remember variables"]
                    },
                    {
                        id: 2,
                        question: "Describe the event loop and asynchronous programming in JavaScript.",
                        modelAnswer: "JavaScript has a single-threaded event loop that handles asynchronous operations. When an async function (like fetch or setTimeout) is called, it's moved to the Web APIs environment. Once completed, its callback is placed in the task queue. The event loop continuously checks if the call stack is empty, then moves callbacks from the task queue to the call stack for execution. This non-blocking behavior enables handling multiple operations without freezing the UI.",
                        keywords: ["event loop", "asynchronous", "single-threaded", "call stack", "task queue", "Web APIs", "callback", "non-blocking", "UI", "setTimeout", "fetch"]
                    },
                    {
                        id: 3,
                        question: "Explain promises and async/await in modern JavaScript.",
                        modelAnswer: "Promises represent eventual completion of asynchronous operations with states: pending, fulfilled, or rejected. They use .then() for success and .catch() for errors. Async/await is syntactic sugar over promises, making async code look synchronous. The async keyword makes a function return a promise, and await pauses execution until the promise settles. This improves code readability and error handling compared to callback hell.",
                        keywords: ["promises", "async/await", "asynchronous", "pending", "fulfilled", "rejected", ".then()", ".catch()", "syntactic sugar", "callback hell", "readability", "error handling"]
                    },
                    {
                        id: 4,
                        question: "Describe prototypal inheritance in JavaScript.",
                        modelAnswer: "JavaScript uses prototypal inheritance where objects can inherit properties and methods from other objects. Each object has an internal link to another object called its prototype. When accessing a property, JavaScript looks up the prototype chain until it finds the property or reaches null. The prototype property exists on functions and points to the object that will be the prototype for instances created with that function as constructor.",
                        keywords: ["prototypal inheritance", "prototype", "prototype chain", "inheritance", "objects", "properties", "methods", "constructor", "internal link"]
                    },
                    {
                        id: 5,
                        question: "Explain the 'this' keyword and its binding in different contexts.",
                        modelAnswer: "The 'this' keyword refers to different objects depending on how it's used: In methods, 'this' refers to the owner object. Alone, 'this' refers to the global object. In functions, 'this' refers to the global object (in non-strict mode) or undefined (in strict mode). In event handlers, 'this' refers to the element that received the event. Arrow functions don't have their own 'this' binding.",
                        keywords: ["this keyword", "binding", "methods", "global object", "functions", "strict mode", "event handlers", "arrow functions", "context"]
                    },
                    {
                        id: 6,
                        question: "Describe JavaScript modules and their implementation.",
                        modelAnswer: "JavaScript modules allow breaking code into separate files with their own scope. ES6 modules use export to expose functionality and import to use it. CommonJS (Node.js) uses module.exports and require(). Modules provide: encapsulation, reusability, maintainability, and dependency management. Modern browsers support ES6 modules natively with &lt;script type='module'&gt; tag.",
                        keywords: ["modules", "ES6 modules", "export", "import", "CommonJS", "module.exports", "require", "encapsulation", "reusability", "maintainability", "dependency management"]
                    },
                    {
                        id: 7,
                        question: "Explain error handling in JavaScript with try-catch and custom errors.",
                        modelAnswer: "JavaScript provides try-catch-finally for error handling. The try block contains code to execute, catch handles errors, and finally runs regardless of outcome. Custom errors can be created by extending the Error class. Best practices include: specific error types, meaningful error messages, proper error logging, and graceful degradation. Error boundaries in frameworks catch component errors.",
                        keywords: ["error handling", "try-catch", "finally", "custom errors", "Error class", "error messages", "error logging", "graceful degradation", "error boundaries"]
                    },
                    {
                        id: 8,
                        question: "Describe functional programming concepts in JavaScript.",
                        modelAnswer: "Functional programming in JavaScript emphasizes: pure functions (no side effects), immutability (avoiding data mutation), first-class functions (functions as values), higher-order functions (functions that take/return functions), and function composition. Key methods include map, filter, reduce for data transformation. Benefits include: predictable code, easier testing, and better parallel processing capability.",
                        keywords: ["functional programming", "pure functions", "immutability", "first-class functions", "higher-order functions", "function composition", "map", "filter", "reduce", "predictable", "testing", "parallel processing"]
                    },
                    {
                        id: 9,
                        question: "Explain memory management and garbage collection in JavaScript.",
                        modelAnswer: "JavaScript automatically manages memory through garbage collection. The main algorithm is mark-and-sweep: it marks reachable objects and sweeps (removes) unreachable ones. Memory leaks can occur from: global variables, forgotten timers/callbacks, DOM references, and closures. Best practices include: nullifying references, using weak references (WeakMap/WeakSet), and proper event listener cleanup.",
                        keywords: ["memory management", "garbage collection", "mark-and-sweep", "reachable objects", "memory leaks", "global variables", "timers", "callbacks", "DOM references", "closures", "weak references", "WeakMap", "WeakSet"]
                    },
                    {
                        id: 10,
                        question: "Describe modern JavaScript features and ES6+ enhancements.",
                        modelAnswer: "Modern JavaScript (ES6+) introduced: let/const for block scoping, arrow functions, template literals, destructuring, spread/rest operators, classes, modules, promises, async/await, and new data structures (Map, Set). These features improve: code readability, maintainability, and developer productivity. TypeScript builds on these with static typing for large-scale applications.",
                        keywords: ["ES6", "modern JavaScript", "let/const", "arrow functions", "template literals", "destructuring", "spread operator", "rest operator", "classes", "modules", "promises", "async/await", "Map", "Set", "TypeScript", "static typing"]
                    }
                ]
            }
        },
        {
            id: 4,
            title: "Python Programming",
            description: "Learn Python for web development, data science, and automation",
            progress: 0,
            passed: false,
            lessons: [
                {
                    id: 1,
                    title: "Python Basics",
                    content: `
                        <h3>Introduction to Python</h3>
                        <p>Python is a versatile, high-level programming language known for its simplicity and readability.</p>
                        
                        <h4>Your First Python Program:</h4>
                        <pre><code>print("Hello, World!")</code></pre>
                        
                        <h4>Key Features:</h4>
                        <ul>
                            <li>Easy to read and write</li>
                            <li>Interpreted language</li>
                            <li>Dynamically typed</li>
                            <li>Extensive standard library</li>
                        </ul>
                    `,
                    completed: false,
                    resources: [
                        { type: 'pdf', title: 'Python Beginner Guide', url: '#' },
                        { type: 'video', title: 'Python Setup Tutorial', url: '#' },
                        { type: 'exercise', title: 'Python Basics Exercises', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "Which function is used to output text in Python?",
                            options: ["console.log()", "print()", "output()", "display()"],
                            correct: 1
                        },
                        {
                            question: "Python is a compiled language. True or False?",
                            options: ["True", "False"],
                            correct: 1
                        },

{
    question: "Which function is used to output text in Python?",
    options: ["console.log()", "print()", "output()", "display()"],
    correct: 1
},
{
    question: "Python is a compiled language. True or False?",
    options: ["True", "False"],
    correct: 1
},
{
    question: "Which symbol is used for comments in Python?",
    options: ["//", "#", "/* */", "<!-- -->"],
    correct: 1
},
{
    question: "Which of these is a valid variable name in Python?",
    options: ["2var", "_var", "var-name", "var name"],
    correct: 1
},
{
    question: "What is the correct file extension for Python files?",
    options: [".pyth", ".pt", ".py", ".pyt"],
    correct: 2
},
{
    question: "Which data type is immutable in Python?",
    options: ["list", "tuple", "dictionary", "set"],
    correct: 1
},
{
    question: "What is the output of `type(5)`?",
    options: ["int", "float", "str", "bool"],
    correct: 0
},
{
    question: "Which keyword is used for defining a function in Python?",
    options: ["function", "def", "fun", "define"],
    correct: 1
},
{
    question: "How do you start a for loop in Python?",
    options: ["for i = 0 to 10:", "for i in range(10):", "for i < 10:", "foreach i in 10:"],
    correct: 1
},
{
    question: "Which operator is used for exponentiation in Python?",
    options: ["^", "**", "exp()", "pow()"],
    correct: 1
},
{
    question: "Which of these is a Python boolean value?",
    options: ["True", "true", "TRUE", "1"],
    correct: 0
},
{
    question: "What is the output of `len('Python')`?",
    options: ["5", "6", "7", "Error"],
    correct: 1
},
{
    question: "Which collection type is ordered, changeable, and allows duplicate members?",
    options: ["set", "list", "tuple", "dictionary"],
    correct: 1
},
{
    question: "Which method adds an item to the end of a list?",
    options: ["add()", "append()", "insert()", "push()"],
    correct: 1
},
{
    question: "Which keyword is used to handle exceptions in Python?",
    options: ["catch", "try", "except", "error"],
    correct: 2
},
{
    question: "What is the output of `5 // 2`?",
    options: ["2.5", "2", "3", "0"],
    correct: 1
},
{
    question: "Which method can convert a string to lowercase?",
    options: ["lower()", "tolower()", "casefold()", "downcase()"],
    correct: 0
},
{
    question: "Which of these is NOT a Python keyword?",
    options: ["pass", "eval", "break", "continue"],
    correct: 1
},
{
    question: "How do you create a dictionary in Python?",
    options: ["{}", "[]", "()", "<>"],
    correct: 0
},
{
    question: "Which operator is used for floor division?",
    options: ["/", "//", "%", "**"],
    correct: 1
},
{
    question: "Which function converts a string to an integer?",
    options: ["str()", "int()", "float()", "toInt()"],
    correct: 1
},
{
    question: "Which keyword is used to create a class in Python?",
    options: ["class", "object", "def", "struct"],
    correct: 0
},
{
    question: "Which of these is a Python tuple?",
    options: ["[1, 2, 3]", "{1, 2, 3}", "(1, 2, 3)", "<1,2,3>"],
    correct: 2
},
{
    question: "How do you check the type of a variable?",
    options: ["type()", "typeof()", "checkType()", "varType()"],
    correct: 0
},
{
    question: "Which method removes an item from a list by value?",
    options: ["pop()", "remove()", "delete()", "discard()"],
    correct: 1
},
{
    question: "Which keyword exits a loop in Python?",
    options: ["break", "exit", "stop", "continue"],
    correct: 0
},
{
    question: "Which of these is a mutable collection?",
    options: ["tuple", "list", "str", "frozenset"],
    correct: 1
},
{
    question: "What is the output of `3 + 2 * 2`?",
    options: ["10", "7", "8", "12"],
    correct: 1
},
{
    question: "Which of these creates an empty set?",
    options: ["{}", "[]", "set()", "empty()"],
    correct: 2
},
{
    question: "Which method returns a string in uppercase?",
    options: ["upper()", "UPPER()", "toUpper()", "uppercase()"],
    correct: 0
},
{
    question: "Which keyword is used to define a generator function?",
    options: ["def", "yield", "return", "generator"],
    correct: 1
},
{
    question: "Which of these is used to iterate over a dictionary’s keys?",
    options: ["dict.keys()", "dict.items()", "dict.values()", "dict.loop()"],
    correct: 0
},
{
    question: "Which method sorts a list in place?",
    options: ["sort()", "sorted()", "order()", "arrange()"],
    correct: 0
},
{
    question: "What is the output of `5 % 2`?",
    options: ["2", "1", "0", "2.5"],
    correct: 1
},
{
    question: "Which function reads input from the user?",
    options: ["scan()", "input()", "read()", "get()"],
    correct: 1
},
{
    question: "Which keyword is used to define a block of code in exception handling?",
    options: ["try", "catch", "finally", "except"],
    correct: 0
},
{
    question: "Which of these is used for multi-line strings?",
    options: ["''", '""', "''' '''", '"'],
    correct: 2
},
{
    question: "Which statement is used to skip an iteration in a loop?",
    options: ["skip", "break", "continue", "pass"],
    correct: 2
},
{
    question: "Which method checks if all elements in a list are true?",
    options: ["all()", "any()", "check()", "verify()"],
    correct: 0
},
{
    question: "Which method checks if any element in a list is true?",
    options: ["all()", "any()", "check()", "verify()"],
    correct: 1
},
{
    question: "Which keyword is used to define a constant in Python?",
    options: ["const", "final", "immutable", "Python has no keyword"],
    correct: 3
},
{
    question: "Which module is used to work with regular expressions?",
    options: ["regex", "re", "regexp", "express"],
    correct: 1
},
{
    question: "Which of these is a Python set?",
    options: ["{1,2,3}", "[1,2,3]", "(1,2,3)", "<1,2,3>"],
    correct: 0
},
{
    question: "Which method adds an element to a set?",
    options: ["add()", "append()", "insert()", "push()"],
    correct: 0
},
{
    question: "Which of these is a Python package manager?",
    options: ["npm", "pip", "gem", "yarn"],
    correct: 1
},
{
    question: "Which statement is used to declare a global variable inside a function?",
    options: ["global", "nonlocal", "external", "public"],
    correct: 0
},
{
    question: "Which of these is NOT a Python data type?",
    options: ["list", "tuple", "array", "dictionary"],
    correct: 2
},
{
    question: "Which method splits a string into a list?",
    options: ["split()", "divide()", "cut()", "separate()"],
    correct: 0
},
{
    question: "Which method joins a list into a string?",
    options: ["concat()", "join()", "combine()", "merge()"],
    correct: 1
},
{
    question: "Which operator checks for equality?",
    options: ["=", "==", "===", "!="],
    correct: 1
},
{
    question: "Which operator checks for inequality?",
    options: ["=", "==", "!=", "!=="],
    correct: 2
},
{
    question: "Which of these is the correct boolean AND operator?",
    options: ["and", "&&", "&", "AND"],
    correct: 0
},
{
    question: "Which of these is the correct boolean OR operator?",
    options: ["or", "||", "|", "OR"],
    correct: 0
},
{
    question: "Which of these is NOT a loop type in Python?",
    options: ["for", "while", "do-while", "loop"],
    correct: 2
},
{
    question: "Which function can convert a list to a tuple?",
    options: ["tuple()", "list()", "set()", "convert()"],
    correct: 0
},
{
    question: "Which function can convert a tuple to a list?",
    options: ["tuple()", "list()", "set()", "convert()"],
    correct: 1
},
{
    question: "Which function rounds a number to the nearest integer?",
    options: ["round()", "ceil()", "floor()", "approx()"],
    correct: 0
},
{
    question: "Which function returns the absolute value of a number?",
    options: ["abs()", "absolute()", "mod()", "value()"],
    correct: 0
},
{
    question: "Which module allows you to work with dates and times?",
    options: ["datetime", "time", "calendar", "date"],
    correct: 0
},
{
    question: "Which keyword is used to exit a function and return a value?",
    options: ["return", "break", "exit", "yield"],
    correct: 0
},
{
    question: "Which method removes the last element from a list?",
    options: ["pop()", "remove()", "delete()", "discard()"],
    correct: 0
},
{
    question: "Which keyword is used for creating an anonymous function?",
    options: ["def", "lambda", "function", "anon"],
    correct: 1
},
{
    question: "Which of these is used to handle multiple exceptions?",
    options: ["try-except", "try-catch", "catch-finally", "try-finally"],
    correct: 0
},
{
    question: "Which keyword is used to declare a non-local variable inside a nested function?",
    options: ["global", "nonlocal", "local", "external"],
    correct: 1
},
{
    question: "Which function returns the maximum value from a list?",
    options: ["max()", "minimum()", "highest()", "top()"],
    correct: 0
},
{
    question: "Which function returns the minimum value from a list?",
    options: ["min()", "maximum()", "lowest()", "bottom()"],
    correct: 0
},
{
    question: "Which function calculates the sum of elements in a list?",
    options: ["sum()", "add()", "total()", "plus()"],
    correct: 0
},
{
    question: "Which method removes all elements from a list?",
    options: ["clear()", "delete()", "removeAll()", "empty()"],
    correct: 0
},
{
    question: "Which of these is a Python keyword for conditional statements?",
    options: ["if", "when", "case", "cond"],
    correct: 0
},
{
    question: "Which of these is used to check multiple conditions?",
    options: ["elif", "elseif", "else if", "otherwise"],
    correct: 0
},
{
    question: "Which keyword defines the default case in a conditional?",
    options: ["else", "otherwise", "default", "finally"],
    correct: 0
},
{
    question: "Which of these is used for string formatting?",
    options: ["f-strings", "str.format()", "percent %", "All of the above"],
    correct: 3
},
{
    question: "Which method removes whitespace from the beginning and end of a string?",
    options: ["strip()", "trim()", "clean()", "remove()"],
    correct: 0
},
{
    question: "Which of these converts a string to a float?",
    options: ["int()", "str()", "float()", "double()"],
    correct: 2
},
{
    question: "Which method replaces parts of a string?",
    options: ["replace()", "swap()", "change()", "substitute()"],
    correct: 0
},
{
    question: "Which of these imports all functions from a module?",
    options: ["import module", "from module import *", "include module", "require module"],
    correct: 1
},
{
    question: "Which keyword is used to create an iterator?",
    options: ["iter", "generator", "yield", "next"],
    correct: 0
},

{
    question: "Which function converts a number to a string?",
    options: ["str()", "string()", "toString()", "convert()"],
    correct: 0
}










                        
                    ]
                }
            ],
            exam: {
                mcq: [
                    {
                        id: 1,
                        question: "Which of the following is used to define a function in Python?",
                        options: ["function", "def", "define", "func"],
                        correct: 1,
                        explanation: "The 'def' keyword is used to define functions in Python, followed by the function name and parameters."
                    },
                    {
                        id: 2,
                        question: "What is the output of print(2 ** 3) in Python?",
                        options: ["6", "8", "9", "23"],
                        correct: 1,
                        explanation: "The ** operator is used for exponentiation in Python, so 2 ** 3 means 2 raised to the power of 3, which is 8."
                    },
                    {
                        id: 3,
                        question: "Which data type is mutable in Python?",
                        options: ["tuple", "string", "list", "int"],
                        correct: 2,
                        explanation: "Lists are mutable (can be modified) in Python, while tuples and strings are immutable."
                    },
                    {
                        id: 4,
                        question: "How do you create a list in Python?",
                        options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "&lt;1, 2, 3&gt;"],
                        correct: 1,
                        explanation: "Lists are created using square brackets [] in Python."
                    },
                    {
                        id: 5,
                        question: "What is the result of 'hello'[1:4]?",
                        options: ["hell", "ello", "ell", "hel"],
                        correct: 2,
                        explanation: "String slicing in Python includes the start index but excludes the end index, so 'hello'[1:4] returns 'ell'."
                    },
                    {
                        id: 6,
                        question: "Which keyword is used to define a function?",
                        options: ["function", "def", "define", "func"],
                        correct: 1,
                        explanation: "The 'def' keyword is used to define functions in Python."
                    },
                    {
                        id: 7,
                        question: "What does the 'len()' function do?",
                        options: [
                            "Returns the length of an object",
                            "Lengthens a string",
                            "Creates a new list",
                            "Calculates logarithm"
                        ],
                        correct: 0,
                        explanation: "The len() function returns the number of items in an object."
                    },
                    {
                        id: 8,
                        question: "Which operator is used for string concatenation?",
                        options: ["+", "&", "concat", ".."],
                        correct: 0,
                        explanation: "The + operator is used for string concatenation in Python."
                    },
                    {
                        id: 9,
                        question: "What is the output of print(3 == '3')?",
                        options: ["True", "False", "Error", "3"],
                        correct: 1,
                        explanation: "In Python, 3 (integer) and '3' (string) are different types, so they are not equal."
                    },
                    {
                        id: 10,
                        question: "How do you check if a key exists in a dictionary?",
                        options: ["key in dict", "dict.has_key()", "dict.contains()", "key.exists()"],
                        correct: 0,
                        explanation: "The 'in' keyword is used to check if a key exists in a dictionary."
                    },
                    {
                        id: 11,
                        question: "What is the purpose of the 'if __name__ == \"__main__\":' statement?",
                        options: [
                            "Defines the main function",
                            "Checks if the script is run directly",
                            "Imports main module",
                            "Defines global variables"
                        ],
                        correct: 1,
                        explanation: "This statement allows code to be executed only when the script is run directly, not when imported as a module."
                    },
                    {
                        id: 12,
                        question: "Which method adds an element to a list?",
                        options: ["add()", "append()", "insert()", "push()"],
                        correct: 1,
                        explanation: "The append() method adds an element to the end of a list."
                    },
                    {
                        id: 13,
                        question: "What does the 'range()' function return?",
                        options: ["A list", "A tuple", "A range object", "A generator"],
                        correct: 2,
                        explanation: "In Python 3, range() returns a range object, not a list."
                    },
                    {
                        id: 14,
                        question: "How do you convert a string to lowercase?",
                        options: [
                            "string.lower()",
                            "string.toLower()",
                            "string.casefold()",
                            "string.downcase()"
                        ],
                        correct: 0,
                        explanation: "The lower() method converts a string to lowercase."
                    },
                    {
                        id: 15,
                        question: "What is the result of bool('False')?",
                        options: ["False", "True", "Error", "None"],
                        correct: 1,
                        explanation: "Any non-empty string is considered True in Python boolean context."
                    },
                    {
                        id: 16,
                        question: "Which data structure is unordered and contains unique elements?",
                        options: ["list", "tuple", "set", "dictionary"],
                        correct: 2,
                        explanation: "Sets are unordered collections of unique elements."
                    },
                    {
                        id: 17,
                        question: "What does the 'pass' statement do?",
                        options: [
                            "Passes arguments to a function",
                            "Does nothing, used as placeholder",
                            "Passes control to next iteration",
                            "Terminates the program"
                        ],
                        correct: 1,
                        explanation: "The pass statement is a null operation - nothing happens when it executes."
                    },
                    {
                        id: 18,
                        question: "How do you create a tuple with one element?",
                        options: ["(1)", "(1,)", "[1]", "{1}"],
                        correct: 1,
                        explanation: "A tuple with one element requires a trailing comma: (1,)"
                    },
                    {
                        id: 19,
                        question: "What is the output of 'hello'.upper()?",
                        options: ["HELLO", "Hello", "hello", "Error"],
                        correct: 0,
                        explanation: "The upper() method converts a string to uppercase."
                    },
                    {
                        id: 20,
                        question: "Which operator is used for exponentiation?",
                        options: ["^", "**", "^^", "exp"],
                        correct: 1,
                        explanation: "The ** operator is used for exponentiation in Python."
                    },
                    {
                        id: 21,
                        question: "What does the 'strip()' method do?",
                        options: [
                            "Removes leading and trailing whitespace",
                            "Splits a string",
                            "Strips characters from middle",
                            "Converts to uppercase"
                        ],
                        correct: 0,
                        explanation: "The strip() method removes leading and trailing whitespace from a string."
                    },
                    {
                        id: 22,
                        question: "How do you get the data type of a variable?",
                        options: ["type()", "dtype()", "typeof()", "datatype()"],
                        correct: 0,
                        explanation: "The type() function returns the type of an object."
                    },
                    {
                        id: 23,
                        question: "What is the result of 10 % 3?",
                        options: ["3", "1", "0", "3.333"],
                        correct: 1,
                        explanation: "The % operator returns the remainder of division."
                    },
                    {
                        id: 24,
                        question: "Which method removes and returns the last element of a list?",
                        options: ["remove()", "pop()", "delete()", "cut()"],
                        correct: 1,
                        explanation: "The pop() method removes and returns the last element of a list."
                    },
                    {
                        id: 25,
                        question: "What does the 'import' statement do?",
                        options: [
                            "Exports functions",
                            "Imports modules",
                            "Includes files",
                            "Loads libraries"
                        ],
                        correct: 1,
                        explanation: "The import statement is used to import modules in Python."
                    },
                    {
                        id: 26,
                        question: "Which method is used to read input from user?",
                        options: ["input()", "read()", "get()", "scan()"],
                        correct: 0,
                        explanation: "The input() function reads a line from input and returns it as a string."
                    },
                    {
                        id: 27,
                        question: "What is the purpose of 'else' clause in loops?",
                        options: [
                            "Executes when loop completes normally",
                            "Always executes after loop",
                            "Executes on error",
                            "Alternative loop condition"
                        ],
                        correct: 0,
                        explanation: "The else clause in loops executes when the loop completes normally (without break)."
                    },
                    {
                        id: 28,
                        question: "How do you open a file for reading?",
                        options: [
                            "open('file.txt', 'r')",
                            "open('file.txt', 'read')",
                            "open('file.txt', 'w')",
                            "open('file.txt')"
                        ],
                        correct: 0,
                        explanation: "The 'r' mode opens a file for reading."
                    },
                    {
                        id: 29,
                        question: "What does the 'enumerate()' function do?",
                        options: [
                            "Adds counter to iterable",
                            "Creates enumeration type",
                            "Counts elements",
                            "Generates numbers"
                        ],
                        correct: 0,
                        explanation: "enumerate() adds a counter to an iterable and returns it as an enumerate object."
                    },
                    {
                        id: 30,
                        question: "Which method is used to add an element to a set?",
                        options: ["add()", "append()", "insert()", "push()"],
                        correct: 0,
                        explanation: "The add() method adds an element to a set."
                    }
                ],
                essay: [
                    {
                        id: 1,
                        question: "Explain the difference between lists and tuples in Python.",
                        modelAnswer: "Lists are mutable (can be modified after creation) and defined with square brackets []. Tuples are immutable (cannot be modified) and defined with parentheses (). Lists have methods like append(), remove(), while tuples are fixed and generally used for heterogeneous data. Tuples are faster and can be used as dictionary keys, while lists cannot.",
                        keywords: ["lists", "tuples", "mutable", "immutable", "square brackets", "parentheses", "append", "remove", "heterogeneous", "dictionary keys", "faster"]
                    },
                    {
                        id: 2,
                        question: "Describe Python's garbage collection mechanism.",
                        modelAnswer: "Python uses automatic garbage collection through reference counting and a cyclic garbage collector. Reference counting tracks how many references point to an object, deleting it when count reaches zero. The cyclic collector handles reference cycles that reference counting cannot resolve. The gc module provides control over garbage collection behavior.",
                        keywords: ["garbage collection", "reference counting", "cyclic garbage collector", "reference cycles", "gc module", "automatic", "memory management"]
                    },
                    {
                        id: 3,
                        question: "Explain Python decorators and their common use cases.",
                        modelAnswer: "Decorators are functions that modify the behavior of other functions without permanently modifying them. They use the @decorator_name syntax. Common use cases include: logging, timing function execution, access control, validation, and memoization. Decorators provide a clean way to extend functionality while keeping code DRY (Don't Repeat Yourself).",
                        keywords: ["decorators", "@ syntax", "modify behavior", "logging", "timing", "access control", "validation", "memoization", "DRY", "extend functionality"]
                    },
                    {
                        id: 4,
                        question: "Describe Python's context managers and the 'with' statement.",
                        modelAnswer: "Context managers manage resources using the 'with' statement, ensuring proper acquisition and release. They implement __enter__() and __exit__() methods. The 'with' statement automatically calls __enter__() at start and __exit__() at end, even if exceptions occur. Common uses include: file handling, database connections, and lock management. contextlib module provides utilities for creating context managers.",
                        keywords: ["context managers", "with statement", "__enter__", "__exit__", "resource management", "file handling", "database connections", "lock management", "contextlib", "exceptions"]
                    },
                    {
                        id: 5,
                        question: "Explain Python's generator functions and the 'yield' keyword.",
                        modelAnswer: "Generator functions use 'yield' to produce a sequence of values lazily, one at a time. They maintain state between calls and resume execution where they left off. Unlike regular functions that return once, generators can yield multiple values. Benefits include: memory efficiency (don't store entire sequence), and ability to represent infinite sequences. Generator expressions provide a concise way to create generators.",
                        keywords: ["generators", "yield", "lazy evaluation", "state", "memory efficiency", "infinite sequences", "generator expressions", "sequence", "values"]
                    },
                    {
                        id: 6,
                        question: "Describe Python's exception hierarchy and custom exception creation.",
                        modelAnswer: "Python's exception hierarchy starts with BaseException, with Exception as the main base class for most exceptions. Common built-in exceptions include: ValueError, TypeError, IndexError, KeyError. Custom exceptions are created by inheriting from Exception or its subclasses. Best practices include: meaningful names, specific exception types, and proper error message formatting. Exception chaining preserves original exceptions.",
                        keywords: ["exception hierarchy", "BaseException", "Exception", "ValueError", "TypeError", "IndexError", "KeyError", "custom exceptions", "inheritance", "error messages", "exception chaining"]
                    },
                    {
                        id: 7,
                        question: "Explain Python's module and package system.",
                        modelAnswer: "Modules are single Python files containing code, while packages are directories containing multiple modules and an __init__.py file. The import system searches sys.path for modules. Relative imports use dots (.) to reference modules within the same package. __all__ variable controls what gets imported with 'from module import *'. Package initialization happens in __init__.py.",
                        keywords: ["modules", "packages", "__init__.py", "sys.path", "import", "relative imports", "__all__", "package initialization", "directory structure"]
                    },
                    {
                        id: 8,
                        question: "Describe Python's data model and magic methods.",
                        modelAnswer: "Python's data model uses magic/dunder (double underscore) methods to define object behavior. Examples include: __init__ (constructor), __str__ (string representation), __len__ (length), __getitem__ (indexing). These methods enable operator overloading, context management, and custom container types. Understanding magic methods is key to creating Pythonic classes that integrate seamlessly with Python's ecosystem.",
                        keywords: ["data model", "magic methods", "dunder methods", "__init__", "__str__", "__len__", "__getitem__", "operator overloading", "context management", "container types", "Pythonic"]
                    },
                    {
                        id: 9,
                        question: "Explain Python's multiprocessing and threading modules.",
                        modelAnswer: "Python provides threading for I/O-bound tasks and multiprocessing for CPU-bound tasks due to GIL (Global Interpreter Lock) limitations. Threading shares memory but is limited by GIL. Multiprocessing uses separate processes with independent memory. concurrent.futures provides high-level interface for both. Key considerations include: synchronization (locks, queues), process/thread pools, and communication mechanisms.",
                        keywords: ["multiprocessing", "threading", "GIL", "I/O-bound", "CPU-bound", "concurrent.futures", "synchronization", "locks", "queues", "process pools", "thread pools", "communication"]
                    },
                    {
                        id: 10,
                        question: "Describe Python's type hinting and static type checking.",
                        modelAnswer: "Python supports optional type hints using syntax like 'variable: type = value'. The typing module provides generic types (List, Dict, Union, Optional). Type checkers like mypy analyze code for type consistency without runtime overhead. Benefits include: better documentation, IDE support, early bug detection, and improved code maintainability. Type hints are ignored at runtime but useful for development tools.",
                        keywords: ["type hints", "static type checking", "typing module", "generic types", "List", "Dict", "Union", "Optional", "mypy", "documentation", "IDE support", "bug detection", "maintainability"]
                    }
                ]
            }
        },
        {
            id: 5,
            title: "C++ Programming",
            description: "Learn C++ from basics to advanced concepts",
            progress: 0,
            passed: false,
            lessons: [
                {
                    id: 1,
                    title: "C++ Basics and Syntax",
                    content: `
                        <h3>Introduction to C++</h3>
                        <p>C++ is a powerful programming language used for system software, game development, and more.</p>
                        
                        <h4>Your First C++ Program:</h4>
                        <pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}</code></pre>
                        
                        <h4>Key Concepts:</h4>
                        <ul>
                            <li><strong>#include</strong> - Includes library files</li>
                            <li><strong>using namespace std</strong> - Uses standard namespace</li>
                            <li><strong>int main()</strong> - Main function where program starts</li>
                            <li><strong>cout</strong> - Outputs text to console</li>
                        </ul>
                    `,
                    completed: false,
                    resources: [
                        { type: 'pdf', title: 'C++ Quick Start Guide', url: '#' },
                        { type: 'video', title: 'C++ Setup Tutorial', url: '#' },
                        { type: 'exercise', title: 'Basic C++ Exercises', url: '#' }
                    ],
                    quiz: [
                        {
                            question: "Which function is the entry point of a C++ program?",
                            options: ["start()", "main()", "init()", "begin()"],
                            correct: 1
                        },


                        
                        {
                            question: "What does cout do?",
                            options: ["Reads input", "Outputs text", "Calculates math", "Creates variables"],
                            correct: 1
                        },
{
question: "Which of the following is used to output text in C++?",
options: ["cout", "cin", "output()", "print()"],
correct: 0
},
{
question: "Which header file is required for input/output operations?",
options: ["<string>", "<iostream>", "<stdio.h>", "<stdlib.h>"],
correct: 1
},
{
question: "Which function is the entry point of a C++ program?",
options: ["start()", "main()", "init()", "begin()"],
correct: 1
},
{
question: "Which operator is used for insertion in C++?",
options: ["<<", ">>", "<=", "::"],
correct: 0
},
{
question: "Which operator is used for extraction in C++?",
options: ["<<", ">>", "->", "::"],
correct: 1
},
{
question: "Which keyword is used to create a variable?",
options: ["var", "let", "define", "None of the above"],
correct: 3
},
{
question: "Which data type stores whole numbers?",
options: ["float", "char", "int", "double"],
correct: 2
},
{
question: "Which data type stores single characters?",
options: ["char", "string", "int", "double"],
correct: 0
},
{
question: "Which symbol ends a C++ statement?",
options: [":", ";", ".", ","],
correct: 1
},
{
question: "Which of the following is used for comments in C++?",
options: ["/* comment */", "// comment", "# comment", "Both A and B"],
correct: 3
},
{
question: "Which loop executes at least once?",
options: ["for", "while", "do-while", "None"],
correct: 2
},
{
question: "Which keyword is used to define a constant?",
options: ["constant", "fixed", "const", "let"],
correct: 2
},
{
question: "Which operator compares two values?",
options: ["=", "==", "===", "<>"],
correct: 1
},
{
question: "Which keyword is used to create a class?",
options: ["object", "define", "class", "struct"],
correct: 2
},
{
question: "Which OOP concept is hiding internal details?",
options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
correct: 3
},
{
question: "Which OOP concept allows multiple forms?",
options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
correct: 1
},
{
question: "Which OOP concept allows reusing code from another class?",
options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
correct: 2
},
{
question: "Which operator is used to access members using an object?",
options: [".", ":", "::", "->"],
correct: 0
},
{
question: "Which keyword allocates memory dynamically?",
options: ["create", "new", "malloc", "alloc"],
correct: 1
},
{
question: "Which keyword frees dynamically allocated memory?",
options: ["free", "delete", "destroy", "remove"],
correct: 1
},
{
question: "Which of the following is a valid C++ data type?",
options: ["number", "integer", "float", "real"],
correct: 2
},
{
question: "Which loop is best when the number of iterations is known?",
options: ["while", "do-while", "for", "switch"],
correct: 2
},
{
question: "Which symbol is used for pointers?",
options: ["&", "*", "@", "%"],
correct: 1
},
{
question: "Which symbol is used to get the address of a variable?",
options: ["*", "&", "#", "@"],
correct: 1
},
{
question: "Which keyword is used to handle exceptions?",
options: ["error", "catch", "exception", "warning"],
correct: 1
},
{
question: "Which function releases allocated arrays?",
options: ["delete", "free", "delete[]", "remove"],
correct: 2
},
{
question: "What is the size of char in C++?",
options: ["1 byte", "2 bytes", "4 bytes", "Depends on compiler"],
correct: 0
},
{
question: "Which operator is used for logical AND?",
options: ["&", "&&", "and", "Both B and C"],
correct: 3
},
{
question: "Which operator increases a value by 1?",
options: ["+", "+=", "++", "**"],
correct: 2
},
{
question: "Which operator is used for OR?",
options: ["|", "||", "or", "Both B and C"],
correct: 3
},
{
question: "Which access specifier makes members public?",
options: ["open", "shared", "public", "global"],
correct: 2
},
{
question: "Which keyword creates a function?",
options: ["func", "function", "define", "None of these"],
correct: 3
},
{
question: "Which statement stops a loop?",
options: ["stop", "break", "exit", "close"],
correct: 1
},
{
question: "Which statement skips to the next loop iteration?",
options: ["break", "exit", "continue", "skip"],
correct: 2
},
{
question: "Which is used to include libraries?",
options: ["import", "use", "#include", "<include>"],
correct: 2
},
{
question: "Which operator is used to access pointer members?",
options: ["*", "&", "->", "."],
correct: 2
},
{
question: "Which keyword prevents inheritance?",
options: ["stop", "final", "sealed", "None"],
correct: 3
},
{
question: "Which function outputs text?",
options: ["cin", "input()", "cout", "write()"],
correct: 2
},
{
question: "Which operator assigns a value?",
options: ["==", "=", "<-", "::"],
correct: 1
},
{
question: "Which keyword is used to define an object?",
options: ["object", "instance", "new", "No keyword needed"],
correct: 3
},
{
question: "Which type of variable keeps its value between function calls?",
options: ["static", "auto", "global", "dynamic"],
correct: 0
},
{
question: "What is the default value of uninitialized variables?",
options: ["0", "undefined", "random garbage", "null"],
correct: 2
},
{
question: "What is an array?",
options: ["Collection of variables", "Single variable", "String name", "Memory block"],
correct: 0
},
{
question: "Which keyword defines a namespace?",
options: ["namespace", "space", "using", "ns"],
correct: 0
},
{
question: "Which keyword is used to return a value?",
options: ["return", "give", "yield", "done"],
correct: 0
},
{
question: "Which symbol creates a block of code?",
options: ["()", "{}", "[]", "<>"],
correct: 1
},
{
question: "Which keyword handles exceptions?",
options: ["try", "catch", "throw", "All of the above"],
correct: 3
},
{
question: "Which keyword is used to create inheritance?",
options: [":", "::", "inherits", "extends"],
correct: 0
},
{
question: "Which of the following is NOT a loop?",
options: ["for", "repeat", "while", "do-while"],
correct: 1
},
{
question: "Which operator checks equality?",
options: ["=", "==", "===", "!"],
correct: 1
},
{
question: "Which is a user-defined data type?",
options: ["int", "float", "class", "double"],
correct: 2
},
{
question: "Which keyword creates a reference?",
options: ["ref", "&", "*", "@"],
correct: 1
},
{
question: "Which function pauses the program?",
options: ["wait()", "pause()", "getch()", "None"],
correct: 2
},
{
question: "Which of these is NOT a datatype?",
options: ["int", "float", "real", "double"],
correct: 2
},
{
question: "Which operator is used with pointers?",
options: ["@", "&", "#", "$"],
correct: 1
},
{
question: "Which operator gives remainder?",
options: ["%", "/", "//", "mod"],
correct: 0
},
{
question: "Which datatype for decimals?",
options: ["int", "double", "char", "string"],
correct: 1
},
{
question: "Which function converts string to int?",
options: ["stoi()", "toInt()", "convert()", "parseInt()"],
correct: 0
},
{
question: "Which function converts int to string?",
options: ["string()", "to_string()", "convert()", "toInt()"],
correct: 1
},
{
question: "Which is a valid loop control structure?",
options: ["switch", "for", "case", "goto"],
correct: 1
},
{
question: "Which operator is used for NOT?",
options: ["!", "~", "not", "None"],
correct: 0
},
{
question: "Which keyword defines private members?",
options: ["private", "hidden", "secret", "none"],
correct: 0
},
{
question: "Which function ends the program?",
options: ["finish()", "exit()", "terminate()", "stop()"],
correct: 1
},
{
question: "Which of these is used for branching?",
options: ["switch", "case", "if", "All of them"],
correct: 3
},
{
question: "Which loop repeats forever?",
options: ["while(true)", "for()", "do()", "repeat()"],
correct: 0
},
{
question: "Which memory is used by new?",
options: ["Stack", "Heap", "ROM", "Register"],
correct: 1
},
{
question: "Which data structure stores multiple types?",
options: ["array", "tuple", "struct", "int"],
correct: 2
},
{
question: "Which of the following is used to take input?",
options: ["cout", "print()", "cin", "type()"],
correct: 2
},
{
question: "Which file extension is used for C++?",
options: [".c", ".cpp", ".cp", ".cs"],
correct: 1
},
{
question: "Which function returns array size?",
options: ["length()", "sizeof()", "count()", "size()"],
correct: 1
},
{
question: "Which keyword creates a new type?",
options: ["typedef", "newtype", "alias", "define"],
correct: 0
},
{
question: "Which operator accesses static members?",
options: ["::", ".", "->", ":"],
correct: 0
},
{
question: "Which of the following supports function overloading?",
options: ["C", "C++", "JavaScript", "HTML"],
correct: 1
},
{
question: "What is the size of int on most systems?",
options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
correct: 2
},
{
question: "Which structure is LIFO?",
options: ["queue", "stack", "array", "list"],
correct: 1
},
{
question: "Which structure is FIFO?",
options: ["stack", "queue", "tree", "set"],
correct: 1
},
{
question: "Which library handles strings?",
options: ["<string>", "<iostream>", "<cstring>", "<sstream>"],
correct: 0
},
{
question: "What is the symbol for address?",
options: ["@", "&", "*", "!"],
correct: 1
},














                    ]
                }
            ],
            exam: {
                mcq: [
                    {
                        id: 1,
                        question: "Which of the following is the correct syntax to output 'Hello World' in C++?",
                        options: [
                            "System.out.println('Hello World');",
                            "cout << 'Hello World';",
                            "print('Hello World');",
                            "Console.WriteLine('Hello World');"
                        ],
                        correct: 1,
                        explanation: "In C++, cout with the insertion operator (<<) is used to output data to the standard output stream."
                    },
                    {
                        id: 2,
                        question: "What is the size of an int data type in C++?",
                        options: ["2 bytes", "4 bytes", "8 bytes", "Depends on the system"],
                        correct: 3,
                        explanation: "The size of int in C++ depends on the system architecture and compiler. It's typically 4 bytes on 32-bit systems and 8 bytes on 64-bit systems."
                    },








                    {
                        id: 3,
                        question: "Which operator is used for dynamic memory allocation in C++?",
                        options: ["malloc", "new", "alloc", "create"],
                        correct: 1,
                        explanation: "The 'new' operator is used for dynamic memory allocation in C++, which returns a pointer to the allocated memory."
                    },
                    {
                        id: 4,
                        question: "What is the purpose of the 'using namespace std;' statement?",
                        options: [
                            "Allows use of standard library functions without std:: prefix",
                            "Includes all C++ libraries",
                            "Defines a new namespace",
                            "Sets the program execution mode"
                        ],
                        correct: 0,
                        explanation: "The 'using namespace std;' directive allows using standard library elements without the std:: prefix."
                    },
                    {
                        id: 5,
                        question: "Which data type is used for true/false values in C++?",
                        options: ["int", "bool", "char", "float"],
                        correct: 1,
                        explanation: "The bool data type is used for boolean values (true/false) in C++."
                    },
                    {
                        id: 6,
                        question: "What is the correct way to end a statement in C++?",
                        options: [".", ";", ":", ","],
                        correct: 1,
                        explanation: "In C++, statements are terminated with a semicolon (;)."
                    },
                    {
                        id: 7,
                        question: "Which header file is needed for input/output operations?",
                        options: ["&lt;stdio.h&gt;", "&lt;iostream&gt;", "&lt;input&gt;", "&lt;output&gt;"],
                        correct: 1,
                        explanation: "The &lt;iostream&gt; header file is needed for input/output operations in C++."
                    },
                    {
                        id: 8,
                        question: "What is the return type of the main() function in C++?",
                        options: ["void", "int", "string", "bool"],
                        correct: 1,
                        explanation: "The main() function in C++ typically returns an int value."
                    },
                    {
                        id: 9,
                        question: "Which operator is used for comments in C++?",
                        options: ["// and /* */", "#", "--", "REM"],
                        correct: 0,
                        explanation: "C++ uses // for single-line comments and /* */ for multi-line comments."
                    },
                    {
                        id: 10,
                        question: "What does the 'cin' object do?",
                        options: ["Outputs data", "Reads input", "Creates files", "Calculates values"],
                        correct: 1,
                        explanation: "The cin object is used to read input from the standard input stream."
                    },
                    {
                        id: 11,
                        question: "Which data type is used for single characters?",
                        options: ["string", "char", "character", "text"],
                        correct: 1,
                        explanation: "The char data type is used for single characters in C++."
                    },
                    {
                        id: 12,
                        question: "What is the purpose of the 'return 0;' statement in main()?",
                        options: [
                            "Indicates successful program execution",
                            "Returns an error code",
                            "Stops the program immediately",
                            "Returns to the beginning"
                        ],
                        correct: 0,
                        explanation: "return 0; in main() typically indicates successful program execution."
                    },
                    {
                        id: 13,
                        question: "Which operator is used for input in C++?",
                        options: ["&lt;&lt;", "&gt;&gt;", "::", "--&gt;"],
                        correct: 1,
                        explanation: "The extraction operator (&gt;&gt;) is used with cin for input operations."
                    },
                    {
                        id: 14,
                        question: "What is a variable in C++?",
                        options: [
                            "A named storage location in memory",
                            "A mathematical equation",
                            "A function parameter",
                            "A data type"
                        ],
                        correct: 0,
                        explanation: "A variable is a named storage location in memory that holds a value."
                    },
                    {
                        id: 15,
                        question: "Which data type is used for decimal numbers?",
                        options: ["int", "float", "char", "bool"],
                        correct: 1,
                        explanation: "The float data type is used for decimal numbers in C++."
                    },
                    {
                        id: 16,
                        question: "What is the correct way to declare a constant variable?",
                        options: ["constant int x = 5;", "const int x = 5;", "final int x = 5;", "readonly int x = 5;"],
                        correct: 1,
                        explanation: "The const keyword is used to declare constant variables in C++."
                    },
                    {
                        id: 17,
                        question: "Which header file is needed for string operations?",
                        options: ["&lt;string&gt;", "&lt;str&gt;", "&lt;text&gt;", "&lt;string.h&gt;"],
                        correct: 0,
                        explanation: "The &lt;string&gt; header file is needed for string operations in C++."
                    },
                    {
                        id: 18,
                        question: "What does the 'endl' manipulator do?",
                        options: [
                            "Ends the program",
                            "Inserts a newline and flushes output",
                            "Creates an end label",
                            "Defines the end of a function"
                        ],
                        correct: 1,
                        explanation: "endl inserts a newline character and flushes the output buffer."
                    },
                    {
                        id: 19,
                        question: "Which operator is used for assignment?",
                        options: ["=", "==", ":=", "&lt;-"],
                        correct: 0,
                        explanation: "The = operator is used for assignment in C++."
                    },
                    {
                        id: 20,
                        question: "What is the range of values for a char data type?",
                        options: ["0 to 255", "-128 to 127", "0 to 65535", "Depends on system"],
                        correct: 1,
                        explanation: "Typically, char has a range of -128 to 127 for signed char or 0 to 255 for unsigned char."
                    },
                    {
                        id: 21,
                        question: "Which data type has the largest size?",
                        options: ["int", "float", "double", "long double"],
                        correct: 3,
                        explanation: "long double typically has the largest size among these data types."
                    },
                    {
                        id: 22,
                        question: "What is the purpose of the 'sizeof' operator?",
                        options: [
                            "Returns the size of a data type",
                            "Calculates mathematical size",
                            "Measures string length",
                            "Counts array elements"
                        ],
                        correct: 0,
                        explanation: "The sizeof operator returns the size in bytes of a data type or object."
                    },
                    {
                        id: 23,
                        question: "Which escape sequence represents a newline?",
                        options: ["\\n", "\\r", "\\t", "\\b"],
                        correct: 0,
                        explanation: "\\n represents a newline character in C++."
                    },
                    {
                        id: 24,
                        question: "What is the default value of an uninitialized variable?",
                        options: ["0", "null", "undefined", "garbage value"],
                        correct: 3,
                        explanation: "Uninitialized variables contain garbage values (whatever was in memory)."
                    },
                    {
                        id: 25,
                        question: "Which operator is used for modulo operation?",
                        options: ["%", "mod", "//", "&"],
                        correct: 0,
                        explanation: "The % operator is used for modulo (remainder) operation."
                    },
                    {
                        id: 26,
                        question: "What does the 'auto' keyword do?",
                        options: [
                            "Automatically deletes variables",
                            "Automatically imports libraries",
                            "Automatically deduces data type",
                            "Creates automatic variables"
                        ],
                        correct: 2,
                        explanation: "The auto keyword automatically deduces the data type from the initializer."
                    },
                    {
                        id: 27,
                        question: "Which data type is used for whole numbers?",
                        options: ["float", "int", "char", "bool"],
                        correct: 1,
                        explanation: "The int data type is used for whole numbers in C++."
                    },
                    {
                        id: 28,
                        question: "What is the purpose of the 'using' directive?",
                        options: [
                            "To include namespace members",
                            "To use specific functions",
                            "To import libraries",
                            "To define new types"
                        ],
                        correct: 0,
                        explanation: "The using directive brings namespace members into current scope."
                    },
                    {
                        id: 29,
                        question: "Which operator has the highest precedence?",
                        options: ["+", "*", "()", "="],
                        correct: 2,
                        explanation: "Parentheses () have the highest precedence in C++."
                    },
                    {
                        id: 30,
                        question: "What is the purpose of the 'break' statement?",
                        options: [
                            "Exits a loop or switch statement",
                            "Breaks the program",
                            "Creates a line break",
                            "Stops function execution"
                        ],
                        correct: 0,
                        explanation: "The break statement exits a loop or switch statement."
                    }
                ],
                essay: [
                    {
                        id: 1,
                        question: "Explain the difference between pass by value and pass by reference in C++.",
                        modelAnswer: "Pass by value creates a copy of the argument, so changes to the parameter don't affect the original variable. Pass by reference passes the memory address, allowing the function to modify the original variable. References are more efficient for large objects and enable two-way communication between functions. C++ also supports pass by pointer, which is similar to pass by reference but uses explicit pointer syntax.",
                        keywords: ["pass by value", "pass by reference", "copy", "memory address", "modify", "efficient", "large objects", "two-way communication", "pointer"]
                    },
                    {
                        id: 2,
                        question: "Describe object-oriented programming principles in C++.",
                        modelAnswer: "C++ supports four main OOP principles: Encapsulation (bundling data and methods, controlling access via access modifiers), Inheritance (creating new classes from existing ones), Polymorphism (same interface, different implementations via function overloading/overriding), and Abstraction (hiding complex implementation details). These principles promote code reusability, maintainability, and modular design. C++ implements these through classes, inheritance, virtual functions, and access specifiers.",
                        keywords: ["encapsulation", "inheritance", "polymorphism", "abstraction", "access modifiers", "function overloading", "function overriding", "reusability", "maintainability", "modular", "classes", "virtual functions", "access specifiers"]
                    },
                    {
                        id: 3,
                        question: "Explain memory management in C++ and the role of constructors/destructors.",
                        modelAnswer: "C++ provides manual memory management using new/delete operators. Constructors initialize objects when created, while destructors clean up resources when objects are destroyed. The Rule of Three/Five ensures proper handling of copy/move operations. Smart pointers (unique_ptr, shared_ptr) automate memory management and prevent leaks in modern C++. RAII (Resource Acquisition Is Initialization) idiom ties resource management to object lifetime.",
                        keywords: ["memory management", "new", "delete", "constructors", "destructors", "Rule of Three", "Rule of Five", "smart pointers", "unique_ptr", "shared_ptr", "memory leaks", "RAII", "resource management"]
                    },
                    {
                        id: 4,
                        question: "Describe templates and generic programming in C++.",
                        modelAnswer: "C++ templates enable generic programming by allowing functions and classes to operate with different data types. Function templates create type-independent functions, while class templates create generic classes. Template specialization allows custom implementations for specific types. Templates provide type safety and performance benefits over macros. The STL (Standard Template Library) extensively uses templates for containers and algorithms.",
                        keywords: ["templates", "generic programming", "function templates", "class templates", "template specialization", "type safety", "performance", "macros", "STL", "containers", "algorithms"]
                    },
                    {
                        id: 5,
                        question: "Explain exception handling in C++.",
                        modelAnswer: "C++ exception handling uses try, catch, and throw keywords. The try block contains code that might throw exceptions. catch blocks handle specific exception types. throw explicitly raises exceptions. Exception specifications (noexcept) indicate whether functions can throw. Stack unwinding ensures proper destruction of local objects. Standard exception classes (std::exception hierarchy) provide common exception types. Exception safety guarantees describe how functions behave when exceptions occur.",
                        keywords: ["exception handling", "try", "catch", "throw", "noexcept", "stack unwinding", "destruction", "std::exception", "exception safety", "guarantees"]
                    },
                    {
                        id: 6,
                        question: "Describe the Standard Template Library (STL) components.",
                        modelAnswer: "The STL provides: Containers (vector, list, map, set) for data storage, Algorithms (sort, find, transform) for data manipulation, Iterators for container traversal, and Function objects for operations. STL components are template-based and work together seamlessly. Key concepts include: complexity guarantees, iterator categories, and allocators for memory management. The STL enables efficient, reusable, and type-safe data structures and algorithms.",
                        keywords: ["STL", "Standard Template Library", "containers", "algorithms", "iterators", "function objects", "vector", "list", "map", "set", "sort", "find", "transform", "complexity", "iterator categories", "allocators", "type-safe"]
                    },
                    {
                        id: 7,
                        question: "Explain move semantics and rvalue references in C++11.",
                        modelAnswer: "C++11 introduced move semantics to optimize resource transfer. Rvalue references (&&) bind to temporary objects, enabling efficient moving instead of copying. Move constructors and move assignment operators transfer ownership of resources. std::move converts lvalues to rvalues for moving. Move semantics significantly improve performance for large objects and enable perfect forwarding. The rule of five extends the rule of three with move operations.",
                        keywords: ["move semantics", "rvalue references", "temporary objects", "moving", "copying", "move constructors", "move assignment", "std::move", "ownership", "performance", "perfect forwarding", "rule of five"]
                    },
                    {
                        id: 8,
                        question: "Describe smart pointers and their usage in modern C++.",
                        modelAnswer: "Smart pointers automate memory management and prevent leaks. unique_ptr represents exclusive ownership and cannot be copied. shared_ptr uses reference counting for shared ownership. weak_ptr breaks circular references in shared_ptr. Smart pointers automatically delete objects when they go out of scope. They provide exception safety and make code more robust. Modern C++ prefers smart pointers over raw pointers for dynamic memory management.",
                        keywords: ["smart pointers", "unique_ptr", "shared_ptr", "weak_ptr", "memory management", "leaks", "exclusive ownership", "reference counting", "shared ownership", "circular references", "exception safety", "robust", "dynamic memory"]
                    },
                    {
                        id: 9,
                        question: "Explain lambda expressions and functional programming in C++.",
                        modelAnswer: "C++11 introduced lambda expressions for creating anonymous function objects. Lambdas have capture lists (specify captured variables), parameters, return type, and body. They can capture by value [=] or reference [&]. Lambdas enable functional programming patterns and are useful with STL algorithms. C++ supports higher-order functions that take or return functions. Functional programming features include: immutability, pure functions, and function composition.",
                        keywords: ["lambda expressions", "anonymous functions", "capture lists", "parameters", "return type", "value capture", "reference capture", "functional programming", "STL algorithms", "higher-order functions", "immutability", "pure functions", "function composition"]
                    },
                    {
                        id: 10,
                        question: "Describe concurrency and multithreading in modern C++.",
                        modelAnswer: "C++11 introduced standard threading support with &lt;thread&gt; header. Threads can be created with function objects, lambdas, or member functions. Synchronization mechanisms include: mutexes, locks, condition variables, and atomic operations. The future/promise pattern handles asynchronous results. Thread pools manage worker threads efficiently. Best practices include: avoiding data races, using RAII for locks, and designing for thread safety. C++17 and C++20 added parallel algorithms and more concurrency features.",
                        keywords: ["concurrency", "multithreading", "thread", "synchronization", "mutex", "locks", "condition variables", "atomic operations", "future", "promise", "asynchronous", "thread pools", "data races", "RAII", "thread safety", "parallel algorithms"]
                    }
                ]
            }
        }
    ],
    achievements: [
        { id: 1, name: "Beginner", description: "Complete your first lesson", earned: false, icon: "🎯" },
        { id: 2, name: "Quick Learner", description: "Complete 3 lessons in one day", earned: false, icon: "⚡" },
        { id: 3, name: "HTML Master", description: "Complete HTML course", earned: false, icon: "🏆" },
        { id: 4, name: "CSS Expert", description: "Complete CSS course", earned: false, icon: "🎨" },
        { id: 5, name: "JavaScript Developer", description: "Complete JavaScript course", earned: false, icon: "⚡" },
        { id: 6, name: "Pythonista", description: "Complete Python course", earned: false, icon: "🐍" },
        { id: 7, name: "C++ Programmer", description: "Complete C++ course", earned: false, icon: "💻" },
        { id: 8, name: "Exam Champion", description: "Pass your first course exam", earned: false, icon: "📝" },
        { id: 9, name: "Perfect Score", description: "Get 100% on any exam", earned: false, icon: "⭐" }
    ],
    currentExam: null,
    examAnswers: {
        mcq: {},
        essay: {}
    },
    examTimer: null,
    examTimeLeft: 2400 // 40 minutes in seconds
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    initializeNavigation();
    renderCourses();
    renderExams();
    setupEventListeners();
});

// Load User Data
function loadUserData() {
    const savedUser = localStorage.getItem('learnhub_user');
    if (savedUser) {
        appData.currentUser = JSON.parse(savedUser);
        updateUI();
    } else {
        showLoginModal();
    }
}

// Save User Data
function saveUserData() {
    if (appData.currentUser) {
        localStorage.setItem('learnhub_user', JSON.stringify(appData.currentUser));
    }
}

// Show Login Modal
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
}

// Initialize Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
        });
    });

    // Start Learning Button
    document.getElementById('startLearningBtn').addEventListener('click', function() {
        showSection('courses');
    });

    // Back to Courses Button
    document.getElementById('backToCourses').addEventListener('click', function() {
        showSection('courses');
    });

    // Back to Exams Button
    document.getElementById('backToExams').addEventListener('click', function() {
        showSection('exams');
    });

    // Back to Courses from Results
    document.getElementById('backToCoursesFromResults').addEventListener('click', function() {
        showSection('courses');
    });

    // Save User Button with Validation
    document.getElementById('saveUserBtn').addEventListener('click', function() {
        const userName = document.getElementById('userName').value.trim();
        const errorElement = document.getElementById('userName').nextElementSibling;
        
        if (!userName) {
            if (!errorElement || !errorElement.classList.contains('error-message')) {
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'Please enter your name to continue';
                document.getElementById('userName').parentNode.appendChild(errorMsg);
            }
            errorElement.style.display = 'block';
            return;
        }
        
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.style.display = 'none';
        }

        appData.currentUser = {
            name: userName,
            points: 0,
            completedLessons: [],
            achievements: [],
            examResults: {},
            coursesPassed: 0,
            joinDate: new Date().toISOString()
        };
        saveUserData();
        document.getElementById('loginModal').style.display = 'none';
        updateUI();
    });

    // Close Modal
    document.querySelector('.close').addEventListener('click', function() {
        document.getElementById('loginModal').style.display = 'none';
    });

    // Exam Actions
    document.getElementById('submitExam').addEventListener('click', submitExam);
    document.getElementById('retakeExam').addEventListener('click', retakeExam);
    document.getElementById('continueLearning').addEventListener('click', function() {
        showSection('courses');
    });
}

// Show Section
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
}

// Render Courses
function renderCourses() {
    const container = document.getElementById('coursesContainer');
    container.innerHTML = '';

    appData.courses.forEach(course => {
        const progress = calculateCourseProgress(course.id);
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-progress">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <p>Progress: ${Math.round(progress)}%</p>
            <p>Status: ${course.passed ? '✅ Passed' : '❌ Not Passed'}</p>
            <button onclick="startCourse(${course.id})" class="cta-button">Start Learning</button>
        `;
        container.appendChild(courseCard);
    });
}

// Render Exams
function renderExams() {
    const container = document.getElementById('examsContainer');
    container.innerHTML = '';

    appData.courses.forEach(course => {
        const examCard = document.createElement('div');
        examCard.className = 'exam-card';
        
        const previousResult = appData.currentUser?.examResults?.[course.id];
        const bestScore = previousResult ? previousResult.percentage : 'N/A';
        
        examCard.innerHTML = `
            <h3>${course.title} Exam</h3>
            <p>${course.description}</p>
            <div class="exam-info">
                <p><strong>Qustion:</strong> 40 </p> 
                <p><strong>Time:</strong>  40 Minutes</p> <br>
              <p><strong>Status:</strong> ${course.passed ? '✅ ' : '❌ '}</p>
         
            </div>
            <button onclick="startExam(${course.id})" class="cta-button" style="width: 100%">
                ${previousResult ? 'Retake Exam' : 'Start Exam'}
            </button>
        `;
        container.appendChild(examCard);
    });
}

// Calculate Course Progress
function calculateCourseProgress(courseId) {
    const course = appData.courses.find(c => c.id === courseId);
    if (!course || !appData.currentUser) return 0;
    
    const completedLessons = course.lessons.filter(lesson => 
        appData.currentUser.completedLessons.includes(`${courseId}-${lesson.id}`)
    ).length;
    
    return (completedLessons / course.lessons.length) * 100;
}

// Start Course
function startCourse(courseId) {
    const course = appData.courses.find(c => c.id === courseId);
    if (course) {
        showLesson(course, course.lessons[0]);
        showSection('lesson');
    }
}

// Show Lesson
function showLesson(course, lesson) {
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonContent').innerHTML = lesson.content;
    
    // Update progress bar
    const progress = calculateCourseProgress(course.id);
    document.getElementById('lessonProgress').style.width = `${progress}%`;
    
    // Setup complete lesson button
    document.getElementById('completeLessonBtn').onclick = function() {
        if (validateQuiz(lesson.quiz)) {
            completeLesson(course.id, lesson.id);
        }
    };

    // Render resources
    renderResources(lesson.resources);
    
    // Render quiz
    renderQuiz(lesson.quiz);
}

// Render Resources
function renderResources(resources) {
    const container = document.getElementById('resourcesContainer');
    container.innerHTML = '';

    if (resources && resources.length > 0) {
        resources.forEach(resource => {
            const resourceCard = document.createElement('div');
            resourceCard.className = 'resource-card';
            
            let icon = '📄';
            if (resource.type === 'video') icon = '🎥';
            if (resource.type === 'exercise') icon = '💪';
            
            resourceCard.innerHTML = `
                <div class="resource-icon">${icon}</div>
                <h4>${resource.title}</h4>
                <small>${resource.type.toUpperCase()}</small>
            `;
            
            resourceCard.addEventListener('click', function() {
                alert(`Opening: ${resource.title}\n(URL: ${resource.url})`);
            });
            
            container.appendChild(resourceCard);
        });
    } else {
        container.innerHTML = '<p>No resources available for this lesson.</p>';
    }
}

// Render Quiz
function renderQuiz(quiz) {
    const quizSection = document.getElementById('quizSection');
    
    if (quiz && quiz.length > 0) {
        let quizHTML = '<div class="quiz"><h3>Test Your Knowledge:</h3>';
        
        quiz.forEach((q, index) => {
            quizHTML += `
                <div class="question" id="question${index}">
                    <p><strong>${index + 1}. ${q.question}</strong></p>
                    ${q.options.map((option, optIndex) => `
                        <label>
                            <input type="radio" name="question${index}" value="${optIndex}" required>
                            ${option}
                        </label><br>
                    `).join('')}
                    <div class="error-message" style="display: none;">Please select an answer</div>
                </div>
            `;
        });
        
        quizHTML += '</div>';
        quizSection.innerHTML = quizHTML;
    } else {
        quizSection.innerHTML = '<p>No quiz available for this lesson.</p>';
    }
}

// Validate Quiz
function validateQuiz(quiz) {
    if (!quiz || quiz.length === 0) return true;
    
    let allAnswered = true;
    
    quiz.forEach((_, index) => {
        const questionElement = document.getElementById(`question${index}`);
        const selectedOption = questionElement.querySelector('input[type="radio"]:checked');
        const errorElement = questionElement.querySelector('.error-message');
        
        if (!selectedOption) {
            errorElement.style.display = 'block';
            allAnswered = false;
        } else {
            errorElement.style.display = 'none';
        }
    });
    
    if (!allAnswered) {
        alert('Please answer all questions before completing the lesson.');
        return false;
    }
    
    return true;
}

// Complete Lesson
function completeLesson(courseId, lessonId) {
    const lessonKey = `${courseId}-${lessonId}`;
    
    if (!appData.currentUser.completedLessons.includes(lessonKey)) {
        appData.currentUser.completedLessons.push(lessonKey);
        appData.currentUser.points += 10;
        
        // Grant achievements
        checkAchievements();
        
        saveUserData();
        updateUI();
        renderCourses();
        
        alert('🎉 Congratulations! You completed the lesson and earned 10 points!');
    }
}

// Start Exam
function startExam(courseId) {
    const course = appData.courses.find(c => c.id === courseId);
    if (!course) return;
    
    appData.currentExam = course;
    appData.examAnswers = { mcq: {}, essay: {} };
    appData.examTimeLeft = 2400; // 40 minutes
    
    showSection('exam');
    renderExam(course);
    startTimer();
}

// Render Exam
function renderExam(course) {
    document.getElementById('examTitle').textContent = `${course.title} Exam`;
    
    // Render navigation buttons
    renderExamNavigation();
    
    // Render MCQ questions
    renderMCQQuestions(course.exam.mcq);
    
    // Render Essay questions
    renderEssayQuestions(course.exam.essay);
    
    // Update progress
    updateExamProgress();
}

// Render Exam Navigation
// Render Exam Navigation
function renderExamNavigation() {
    const navContainer = document.getElementById('questionNav');
    navContainer.innerHTML = '';
    
    // We don't need numbered navigation buttons since you have Next/Previous buttons
    // We can leave it empty or add a guidance message
  //  navContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 1rem;">Use the "Next" and "Previous" buttons to navigate between questions</p>';
}

// Render MCQ Questions
function renderMCQQuestions(mcqQuestions) {
    const container = document.getElementById('mcqQuestions');
    container.innerHTML = '';
    
    mcqQuestions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'mcq-question';
        questionElement.id = `mcq-${index}`;
        questionElement.style.display = index === 0 ? 'block' : 'none';
        
        questionElement.innerHTML = `
            <h4>Question ${index + 1}</h4>
            <p>${question.question}</p>
            <div class="mcq-options">
                ${question.options.map((option, optIndex) => `
                    <div class="mcq-option ${appData.examAnswers.mcq[index] === optIndex ? 'selected' : ''}" 
                         onclick="selectMCQAnswer(${index}, ${optIndex})">
                        ${String.fromCharCode(65 + optIndex)}. ${option}
                    </div>
                `).join('')}
            </div>
            <div class="question-navigation">
                ${index > 0 ? `<button onclick="showQuestion('mcq', ${index-1})" class="back-btn">Previous</button>` : ''}
                ${index < mcqQuestions.length - 1 ? `<button onclick="showQuestion('mcq', ${index+1})" class="cta-button">Next</button>` : ''}
                ${index === mcqQuestions.length - 1 ? `<button onclick="showQuestion('essay', 0)" class="cta-button">Go to Essay Questions</button>` : ''}
            </div>
        `;
        
        container.appendChild(questionElement);
    });
}

// Render Essay Questions
function renderEssayQuestions(essayQuestions) {
    const container = document.getElementById('essayQuestions');
    container.innerHTML = '';
    
    essayQuestions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'essay-question';
        questionElement.id = `essay-${index}`;
        questionElement.style.display = 'none';
        
        const currentAnswer = appData.examAnswers.essay[index] || '';
        
        questionElement.innerHTML = `
            <h4>Question ${index + 31}</h4>
            <p>${question.question}</p>
            <textarea class="essay-answer" placeholder="Type your answer here..." 
                      oninput="saveEssayAnswer(${index}, this.value)">${currentAnswer}</textarea>
            <div class="question-navigation">
                ${index > 0 ? `<button onclick="showQuestion('essay', ${index-1})" class="back-btn">Previous</button>` : ''}
                ${index === 0 ? `<button onclick="showQuestion('mcq', 29)" class="back-btn">Back to MCQs</button>` : ''}
                ${index < essayQuestions.length - 1 ? `<button onclick="showQuestion('essay', ${index+1})" class="cta-button">Next</button>` : ''}
            </div>
        `;
        
        container.appendChild(questionElement);
    });
}

// Show Question
function showQuestion(type, index) {
    // Hide all questions
    document.querySelectorAll('.mcq-question, .essay-question').forEach(q => {
        q.style.display = 'none';
    });
    
    // Show selected question
    document.getElementById(`${type}-${index}`).style.display = 'block';
    
    // Update navigation buttons
    updateNavigationButtons(type, index);
}

// Update Navigation Buttons
function updateNavigationButtons(type, index) {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    if (type === 'mcq') {
        navButtons[index].classList.add('active');
    } else {
        navButtons[30 + index].classList.add('active');
    }
    
    // Mark answered questions
    updateAnsweredQuestions();
}

// Update Answered Questions
function updateAnsweredQuestions() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    // Mark MCQ answers
    for (let i = 0; i < 30; i++) {
        if (appData.examAnswers.mcq[i] !== undefined) {
            navButtons[i].classList.add('answered');
        } else {
            navButtons[i].classList.remove('answered');
        }
    }
    
    // Mark Essay answers
    for (let i = 0; i < 10; i++) {
        if (appData.examAnswers.essay[i] && appData.examAnswers.essay[i].trim() !== '') {
            navButtons[30 + i].classList.add('answered');
        } else {
            navButtons[30 + i].classList.remove('answered');
        }
    }
}

// Select MCQ Answer
function selectMCQAnswer(questionIndex, optionIndex) {
    appData.examAnswers.mcq[questionIndex] = optionIndex;
    
    // Update UI
    const questionElement = document.getElementById(`mcq-${questionIndex}`);
    const options = questionElement.querySelectorAll('.mcq-option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    updateAnsweredQuestions();
    updateExamProgress();
}

// Save Essay Answer
function saveEssayAnswer(questionIndex, answer) {
    appData.examAnswers.essay[questionIndex] = answer;
    updateAnsweredQuestions();
    updateExamProgress();
}

// Update Exam Progress
function updateExamProgress() {
    const totalQuestions = 40;
    let answered = 0;
    
    // Count answered MCQs
    answered += Object.keys(appData.examAnswers.mcq).length;
    
    // Count answered essays (non-empty)
    answered += Object.values(appData.examAnswers.essay).filter(answer => 
        answer && answer.trim() !== ''
    ).length;
    
    document.getElementById('examProgress').textContent = `Progress: ${answered}/${totalQuestions}`;
}

// Start Timer
function startTimer() {
    if (appData.examTimer) {
        clearInterval(appData.examTimer);
    }
    
    appData.examTimer = setInterval(() => {
        appData.examTimeLeft--;
        
        if (appData.examTimeLeft <= 0) {
            clearInterval(appData.examTimer);
            submitExam();
            return;
        }
        
        updateTimerDisplay();
    }, 1000);
    
    updateTimerDisplay();
}

// Update Timer Display
function updateTimerDisplay() {
    const minutes = Math.floor(appData.examTimeLeft / 60);
    const seconds = appData.examTimeLeft % 60;
    document.getElementById('examTimer').textContent = 
        `Time: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Submit Exam
function submitExam() {
    if (appData.examTimer) {
        clearInterval(appData.examTimer);
    }
    
    const results = calculateExamResults();
    showExamResults(results);
}

// Calculate Exam Results
function calculateExamResults() {
    const course = appData.currentExam;
    let mcqScore = 0;
    let essayScore = 0;
    
    // Calculate MCQ score
    course.exam.mcq.forEach((question, index) => {
        if (appData.examAnswers.mcq[index] === question.correct) {
            mcqScore++;
        }
    });
    
    // Calculate Essay score (simplified - in real app, this would need AI or manual grading)
    course.exam.essay.forEach((question, index) => {
        const answer = appData.examAnswers.essay[index] || '';
        if (answer.trim().length > 0) {
            // Basic scoring based on answer length and keyword matching
            let questionScore = 0;
            const wordCount = answer.split(/\s+/).length;
            
            // Check for keywords in answer
            const keywordMatches = question.keywords.filter(keyword => 
                answer.toLowerCase().includes(keyword.toLowerCase())
            ).length;
            
            // Base score on length and keyword matches
            if (wordCount >= 50) questionScore += 2;
            if (wordCount >= 100) questionScore += 1;
            if (keywordMatches >= 3) questionScore += 2;
            if (keywordMatches >= 5) questionScore += 1;
            
            // Cap at 5 points per essay question
            essayScore += Math.min(questionScore, 5);
        }
    });
    
    const totalScore = mcqScore + essayScore;
    const percentage = (totalScore / 40) * 100;
    const passed = percentage >= 50;
    
    return {
        mcqScore,
        essayScore,
        totalScore,
        percentage: Math.round(percentage),
        passed,
        courseId: course.id,
        answers: { ...appData.examAnswers },
        timestamp: new Date().toISOString()
    };
}

// Show Exam Results
function showExamResults(results) {
    showSection('results');
    
    // Update overall score
    document.getElementById('overallScore').textContent = `${results.percentage}%`;
    document.getElementById('examStatus').textContent = results.passed ? 'Passed' : 'Failed';
    document.getElementById('examStatus').className = `status ${results.passed ? 'passed' : 'failed'}`;
    
    // Update score breakdown
    document.getElementById('mcqScore').textContent = `${results.mcqScore}/30`;
    document.getElementById('essayScore').textContent = `${results.essayScore}/10`;
    document.getElementById('totalScore').textContent = `${results.totalScore}/40`;
    
    // Render detailed results
    renderMCQReview(results);
    renderEssayReview(results);
    
    // Update user data
    if (appData.currentUser) {
        if (!appData.currentUser.examResults) {
            appData.currentUser.examResults = {};
        }
        
        appData.currentUser.examResults[results.courseId] = results;
        
        // Update course passed status
        if (results.passed) {
            const course = appData.courses.find(c => c.id === results.courseId);
            if (course && !course.passed) {
                course.passed = true;
                appData.currentUser.coursesPassed++;
                appData.currentUser.points += 100;
                grantAchievement(8); // Exam Champion
                
                if (results.percentage === 100) {
                    grantAchievement(9); // Perfect Score
                }
            }
        }
        
        saveUserData();
        updateUI();
        renderCourses();
        renderExams();
    }
}

// Render MCQ Review
function renderMCQReview(results) {
    const container = document.getElementById('mcqReview');
    container.innerHTML = '';
    
    appData.currentExam.exam.mcq.forEach((question, index) => {
        const userAnswer = appData.examAnswers.mcq[index];
        const isCorrect = userAnswer === question.correct;
        
        const resultItem = document.createElement('div');
        resultItem.className = `result-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        resultItem.innerHTML = `
            <h4>Question ${index + 1}</h4>
            <p><strong>${question.question}</strong></p>
            <p>Your answer: ${userAnswer !== undefined ? question.options[userAnswer] : 'Not answered'}</p>
            <p>Correct answer: ${question.options[question.correct]}</p>
            <div class="feedback">
                <strong>Explanation:</strong> ${question.explanation}
            </div>
        `;
        
        container.appendChild(resultItem);
    });
}

// Render Essay Review
function renderEssayReview(results) {
    const container = document.getElementById('essayReview');
    container.innerHTML = '';
    
    appData.currentExam.exam.essay.forEach((question, index) => {
        const userAnswer = appData.examAnswers.essay[index] || 'Not answered';
        
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        
        resultItem.innerHTML = `
            <h4>Question ${index + 31}</h4>
            <p><strong>${question.question}</strong></p>
            <p><strong>Your answer:</strong> ${userAnswer}</p>
            <div class="feedback">
                <strong>Model answer:</strong> ${question.modelAnswer}
            </div>
        `;
        
        container.appendChild(resultItem);
    });
}

// Retake Exam
function retakeExam() {
    startExam(appData.currentExam.id);
}

// Check Achievements
function checkAchievements() {
    const user = appData.currentUser;
    
    // First lesson achievement
    if (user.completedLessons.length === 1) {
        grantAchievement(1);
    }
    
    // Course completion achievements
    appData.courses.forEach(course => {
        const completedInCourse = course.lessons.filter(lesson => 
            user.completedLessons.includes(`${course.id}-${lesson.id}`)
        ).length;
        
        if (completedInCourse === course.lessons.length) {
            if (course.id === 1) grantAchievement(3); // HTML Master
            if (course.id === 2) grantAchievement(4); // CSS Expert
            if (course.id === 3) grantAchievement(5); // JavaScript Developer
            if (course.id === 4) grantAchievement(6); // Pythonista
            if (course.id === 5) grantAchievement(7); // C++ Programmer
        }
    });
}

// Grant Achievement
function grantAchievement(achievementId) {
    const achievement = appData.achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.earned) {
        achievement.earned = true;
        if (!appData.currentUser.achievements.includes(achievementId)) {
            appData.currentUser.achievements.push(achievementId);
            alert(`🎊 Congratulations! You earned achievement: ${achievement.name}`);
        }
    }
}

// Run Code in Editor
function runCode() {
    const code = document.getElementById('codeEditor').value;
    const output = document.getElementById('output');
    
    try {
        // For HTML code
        if (code.includes('<') || code.includes('&lt;')) {
            output.innerHTML = code;
        } 
        // For JavaScript code
        else if (code.includes('console.log') || code.includes('function')) {
            // Create a safe execution environment
            const result = new Function(code)();
            output.textContent = result || 'Code executed successfully. Check browser console for output.';
        } 
        // For other languages
        else {
            output.textContent = code;
        }
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
        output.className = 'output-error';
    }
}

// Update UI
function updateUI() {
    if (appData.currentUser) {
        document.getElementById('userPoints').textContent = `${appData.currentUser.points} points`;
        document.getElementById('completedLessons').textContent = appData.currentUser.completedLessons.length;
        document.getElementById('totalPoints').textContent = appData.currentUser.points;
        document.getElementById('achievementsCount').textContent = appData.currentUser.achievements.length;
        document.getElementById('coursesPassed').textContent = appData.currentUser.coursesPassed || 0;
        
        renderAchievements();
    }
}

// Render Achievements
function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    container.innerHTML = '';
    
    appData.achievements.forEach(achievement => {
        const achievementCard = document.createElement('div');
        achievementCard.className = `achievement-card ${achievement.earned ? 'earned' : 'locked'}`;
        achievementCard.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <h4>${achievement.name}</h4>
            <p>${achievement.description}</p>
            <span>${achievement.earned ? 'Earned' : 'Locked'}</span>
        `;
        container.appendChild(achievementCard);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('loginModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Enter key support for login
    document.getElementById('userName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('saveUserBtn').click();
        }
    });
}