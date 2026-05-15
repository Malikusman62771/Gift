function FloatingHearts() {
  const hearts = Array.from({ length: 20 })

  return (
    <>
      {hearts.map((_, index) => (
        <div
          key={index}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${3 + Math.random() * 5}s`,
          }}
        >
          ❤️
        </div>
      ))}
    </>
  )
}

export default FloatingHearts
