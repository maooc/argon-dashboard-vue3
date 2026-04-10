import React from 'react'

const Paragraphs: React.FC = () => {
  return (
    <div className="w-full">
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Paragraph</span>
        </div>
        <div className="md:w-3/4">
          <p>
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers. I understand culture. I am the nucleus. I think that&apos;s a responsibility
            that I have, to push possibilities, to show people, this is the level that things could be
            at.
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Lead Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="lead">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers. I understand culture. I am the nucleus. I think that&apos;s a responsibility
            that I have, to push possibilities, to show people, this is the level that things could be
            at.
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Quote</span>
        </div>
        <div className="md:w-3/4">
          <blockquote className="blockquote">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.
            </p>
            <footer className="blockquote-footer">
              <div className="before:content-['\2014\A0'] inline-block mr-1">Someone famous in</div>
              <cite title="Source Title">Source Title</cite>
            </footer>
          </blockquote>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Muted Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-muted">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Primary Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-primary">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Info Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-info">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Success Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-success">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Warning Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-warning">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Danger Text</span>
        </div>
        <div className="md:w-3/4">
          <p className="text-danger">
            I will be the leader of a company that ends up being worth billions of dollars, because I
            got the answers...
          </p>
        </div>
      </div>
    </div>
  )
}

export default Paragraphs
