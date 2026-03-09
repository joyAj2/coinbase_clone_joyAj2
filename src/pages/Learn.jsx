import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import PageContainer from '../components/layout/PageContainer'
import { learnPosts } from '../data/cryptoData'
import bitcoin21Image from '../assets/Bitcoin21.jpeg'
import ethereumImage from '../assets/Ethereum.jpeg'
import riskImage from '../assets/risk.jpeg'
import defiImage from '../assets/DeFi.jpeg'
import ntfsImage from '../assets/NTFs.jpeg'
import cryptoImage from '../assets/Crypto.jpeg'
import rewardsImage from '../assets/rewards.jpeg'
import layer2Image from '../assets/layer2.png'
import getCryptoImage from '../assets/GetCrypto.jpeg'
import marketCryptoImage from '../assets/marketCrypto.jpeg'

const learnPostImages = {
  1: bitcoin21Image,
  2: ethereumImage,
  3: riskImage,
  4: defiImage,
  5: ntfsImage,
  6: cryptoImage,
  7: rewardsImage,
  8: marketCryptoImage,
  9: layer2Image,
  10: getCryptoImage,
}

function ArticleCard({ post, featured = false }) {
  const card = (
    <Card
      as={Link}
      to="#"
      className="block transition hover:shadow-md"
    >
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-gradient-to-br from-slate-200 to-slate-300">
        {learnPostImages[post.id] ? (
          <img
            src={learnPostImages[post.id]}
            alt={post.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500" aria-hidden>
            <span className="text-sm font-medium">Article</span>
          </div>
        )}
      </div>
      <div className={featured ? 'mt-6' : 'mt-4'}>
        <Badge variant="primary" size="sm" className="mb-2">
          {post.category}
        </Badge>
        <h2 className={`font-semibold text-slate-900 ${featured ? 'text-2xl' : 'text-lg'}`}>
          {post.title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{post.readTime}</p>
        {featured && (
          <p className="mt-3 text-slate-600">{post.description}</p>
        )}
      </div>
    </Card>
  )
  return card
}

function Learn() {
  const featuredPost = learnPosts.find((p) => p.featured) || learnPosts[0]
  const gridPosts = learnPosts.filter((p) => p.id !== featuredPost.id)

  return (
    <section className="py-14">
      <PageContainer>
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Learn and Earn
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Build your crypto knowledge with free lessons and earn rewards along the way.
          </p>
        </header>

        {featuredPost && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Featured</h2>
            <div className="max-w-2xl">
              <ArticleCard post={featuredPost} featured />
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Explore topics</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl bg-coinbase-blue px-6 py-12 text-center text-white sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Start learning today
          </h2>
          <p className="mx-auto mt-3 max-w-md text-blue-100">
            New to crypto? Begin with our beginner guides and earn as you learn.
          </p>
          <Button
            to="/signup"
            size="lg"
            className="mt-8 !bg-white !text-coinbase-blue hover:!bg-blue-50"
          >
            Start learning
          </Button>
        </div>
      </PageContainer>
    </section>
  )
}

export default Learn
