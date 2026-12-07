import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { allBlogPosts } from "../data/blogPosts";

export default function BlogArchive() {
  const posts = [...new Map(allBlogPosts.map(post => [post.path, post])).values()];
  return (
    <div className="bg-white">
      <SEO
        title="Complete Article Archive | The SOLAR Project"
        description="Browse the complete SOLAR article archive: registry reform, public safety, institutional accountability, legal process, reentry, and research."
      />
      <section className="bg-slate-800 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="text-sm font-semibold text-slate-200 underline underline-offset-4">← Back to Blog &amp; Analysis</Link>
          <h1 className="text-3xl md:text-4xl font-bold mt-4">Complete Article Archive</h1>
          <p className="text-slate-200 mt-3">Explore all {posts.length} published SOLAR articles, newest first.</p>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10" aria-label="All published articles">
        <ul className="divide-y divide-slate-200">
          {posts.map(post => (
            <li key={post.path} className="py-4">
              <Link to={post.path} className="text-lg font-semibold text-blue-800 hover:underline">{post.title}</Link>
              <p className="text-sm text-slate-600 mt-1">{post.date} · {post.category} · {post.readTime}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
