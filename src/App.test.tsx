import { render, screen } from "@testing-library/react"
import App from "./App"
import userEvent from "@testing-library/user-event"


describe('1. Rendering and Basic Queries', () => {
    describe('1.1 Component renders', async () => {
        it('confirm the component can be rendered', async () => {
            render(<App />)
            expect(screen.getByText('Comments')).toBeInTheDocument()
        })
    })

    describe('1.2 Form elements appear', () => {
        it('Ensure the textarea is visible', async () => {
            render(<App />)
            expect(screen.getByRole('button')).toBeInTheDocument()
        })
        it('Ensure the submit button is visible', async () => {
            render(<App />)
            expect(screen.getByPlaceholderText('Write a comment...')).toBeInTheDocument()
        })
    })
})

describe('2. User Input & Interaction', () => {
    describe('2.1 Typing updates the textarea', async () => {
        it('should update the textarea value when user typing', async () => {
            const user = userEvent.setup()
            render(<App />)
            const textarea = screen.getByPlaceholderText('Write a comment...') as HTMLTextAreaElement
            await user.type(textarea, 'This is a typing from integration test')
            expect(textarea.value).toEqual('This is a typing from integration test')
        })
    })

    describe('2.2 Submitting adds a comment', async () => {
        it('should verify the comment appear in the list when user submit comment', async () => {
            const user = userEvent.setup()
            render(<App />)
            const textarea = screen.getByPlaceholderText('Write a comment...') as HTMLTextAreaElement
            await user.type(textarea, 'This is a typing from integration test')
            const button = screen.getByRole('button')
            await user.click(button)

            const comments = screen.getAllByTestId('comment-item')
            expect(comments.length).toEqual(1)
            expect(comments[0]).toHaveTextContent(
                'This is a typing from integration test'
            )
            const year = new Date().getFullYear()
            expect(screen.getByTestId('comment-item-timestamp')).toHaveTextContent(year.toString())
        })
    })
})

describe('3. Form Behaviour', () => {
    describe('3.1 Textarea clears after submit', async () => {
        it('should clears the textarea after user click submit', async () => {
            const user = userEvent.setup()
            render(<App />)
            const textarea = screen.getByPlaceholderText('Write a comment...') as HTMLTextAreaElement
            await user.type(textarea, 'This is a typing from integration test')
            const button = screen.getByRole('button')
            await user.click(button)

            const comments = screen.getAllByTestId('comment-item')
            expect(comments.length).toEqual(1)
            expect(comments[0]).toHaveTextContent(
                'This is a typing from integration test'
            )
            expect(textarea.value).toEqual("")
        })
    })

    describe('3.2 Prevent empty comments', async () => {
        it('should ensure user cannot submit when the textarea value is empty for initial state', async () => {
            const user = userEvent.setup()
            render(<App />)
            const button = screen.getByRole('button')
            await user.click(button)

            expect(screen.getByTestId('comment-list')).toHaveTextContent('No comments yet. Be the first to comment!')
        })

        it('should ensure user cannot submit when the textarea value is empty after comment added', async () => {
            const user = userEvent.setup()
            render(<App />)
            const textarea = screen.getByPlaceholderText('Write a comment...') as HTMLTextAreaElement
            await user.type(textarea, 'This is a typing from integration test')
            const button = screen.getByRole('button')
            await user.click(button)

            const comments = screen.getAllByTestId('comment-item')

            await user.click(button)
            expect(comments.length).toEqual(1)
        })
    })
})

describe('4. Comment List Behavior', async () => {
    describe('4.1 Multiple comments rendered in order', () => {
        it('should render the comments in order', async () => {
            const user = userEvent.setup()
            render(<App />)
            const textarea = screen.getByPlaceholderText('Write a comment...') as HTMLTextAreaElement
            const button = screen.getByRole('button')

            await user.type(textarea, 'Comment 1')
            await user.click(button)
            await user.type(textarea, 'Comment 2')
            await user.click(button)
            await user.type(textarea, 'Comment 3')
            await user.click(button)

            const commentList = screen.getByTestId('comment-list')
            const comments = screen.getAllByTestId('comment-item')
            expect(commentList).toBeDefined()
            expect(comments[0]).toHaveTextContent('Comment 3')
            expect(comments[1]).toHaveTextContent('Comment 2')
            expect(comments[2]).toHaveTextContent('Comment 1')
        })
    })
})